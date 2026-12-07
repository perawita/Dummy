import React from 'react';
import { ArrowRight, MapPin, Phone, CheckSquare } from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/company';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-white/10 bg-[#102438] text-white"
    >
      {/* Architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center border-l-2 border-[#F28C28] pl-3 text-xs font-semibold tracking-wide text-white/85 sm:text-sm">
              <span>{COMPANY_INFO.brandName} &middot; {COMPANY_INFO.name}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {COMPANY_INFO.heroTitle}
            </h1>

            <p className="mt-4 max-w-[52ch] text-base leading-[1.55] text-white/80 sm:text-[17px]">
              {COMPANY_INFO.heroDescription}
            </p>

            {/* Core TBT Ecosystem Tags */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-white/85">
              <span className="rounded-md border border-white/15 bg-[#0B1929] px-3 py-1">
                Design &amp; Build
              </span>
              <span className="rounded-md border border-white/15 bg-[#0B1929] px-3 py-1">
                Canopy &amp; Las
              </span>
              <span className="rounded-md border border-white/15 bg-[#0B1929] px-3 py-1">
                Interior
              </span>
              <span className="rounded-md border border-white/15 bg-[#0B1929] px-3 py-1">
                Bor Sumur &amp; Anti Rayap
              </span>
              <span className="rounded-md border border-white/15 bg-[#0B1929] px-3 py-1">
                Pindahan &amp; Perbaikan
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={buildWhatsAppUrl(
                  `Halo ${COMPANY_INFO.brandName}, saya ingin konsultasi mengenai bangun / renovasi / perbaikan rumah.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D97719] sm:text-base"
              >
                <span>Konsultasi via WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#layanan"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/25 bg-[#0B1929] px-6 py-3 text-sm font-semibold text-white transition hover:border-white/50 sm:text-base"
              >
                Lihat 8 Layanan Kami
              </a>
            </div>
          </div>

          {/* Right Column: Animated Architectural Construction Scene */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0B1929]">
              <svg
                viewBox="0 0 800 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Animasi ilustrasi konstruksi dan pembangunan rumah Tukang Bangunan Tangerang"
                className="aspect-[16/10] w-full"
              >
                <rect width="800" height="500" fill="#0B1929" />
                <path
                  d="M0 100H800M0 200H800M0 300H800M0 400H800M160 0V500M320 0V500M480 0V500M640 0V500"
                  stroke="#102438"
                  strokeWidth="1.5"
                />

                {/* Tower Crane Mast */}
                <path
                  d="M160 440V110M185 440V110M160 110H185M160 160L185 185M160 210L185 235M160 260L185 285M160 310L185 335M160 360L185 385"
                  stroke="#F28C28"
                  strokeWidth="3"
                />
                {/* Crane Jib */}
                <path
                  d="M90 130H550L520 100H140L90 130Z"
                  stroke="#F28C28"
                  strokeWidth="3"
                  fill="#102438"
                  fillOpacity="0.6"
                />
                {/* Pulsing Crane Beacon */}
                <circle cx="172" cy="96" r="5" fill="#F28C28" className="animate-pulse" />

                {/* Moving Crane Trolley & Hoist */}
                <g className="animate-crane-trolley">
                  <rect x="442" y="126" width="24" height="10" rx="2" fill="#F28C28" />
                  <g className="animate-crane-cable">
                    <path
                      d="M454 136V208"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      className="animate-blueprint-dash"
                    />
                    <rect x="438" y="208" width="32" height="14" rx="2" fill="#F28C28" />
                  </g>
                </g>

                {/* Main Building Structure */}
                <rect
                  x="240"
                  y="190"
                  width="230"
                  height="250"
                  fill="#102438"
                  stroke="#FFFFFF"
                  strokeOpacity="0.38"
                  strokeWidth="2"
                />
                <rect x="265" y="220" width="38" height="24" fill="#F28C28" fillOpacity="0.9" />
                <rect x="320" y="220" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="375" y="220" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="265" y="265" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect
                  x="320"
                  y="265"
                  width="38"
                  height="24"
                  fill="#F28C28"
                  fillOpacity="0.65"
                  className="animate-pulse"
                />
                <rect x="375" y="265" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="265" y="310" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="320" y="310" width="38" height="24" fill="#FFFFFF" fillOpacity="0.18" />
                <rect x="375" y="310" width="38" height="24" fill="#F28C28" fillOpacity="0.75" />

                {/* Secondary Structure */}
                <rect
                  x="500"
                  y="260"
                  width="180"
                  height="180"
                  fill="#152E47"
                  stroke="#FFFFFF"
                  strokeOpacity="0.3"
                  strokeWidth="2"
                />
                <path
                  d="M500 310H680M500 360H680M560 260V440M620 260V440"
                  stroke="#FFFFFF"
                  strokeOpacity="0.15"
                  strokeWidth="2"
                />
                {/* Blueprint Measurement Line */}
                <path
                  d="M240 462H680"
                  stroke="#FFFFFF"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  className="animate-blueprint-dash"
                />

                {/* Ground Line */}
                <path d="M60 440H740" stroke="#F28C28" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <p className="mt-2.5 text-xs text-white/60">
              Bingung mau renovasi atau bangun rumah? Percayakan pada tim TBT ({COMPANY_INFO.websiteDisplay}).
            </p>
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 text-xs text-white/80 sm:grid-cols-3 sm:gap-6 sm:text-sm">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#F28C28]" />
            <span>Jl. Zeta Raya No. 84, Cimone, Karawaci Baru, Tangerang</span>
          </div>
          <div className="flex items-center gap-2.5">
            <CheckSquare className="h-4 w-4 shrink-0 text-[#F28C28]" />
            <span>Bangun &amp; Renovasi Mulai 3 Jutaan</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#F28C28]" />
            <a
              href={buildWhatsAppUrl(
                `Halo ${COMPANY_INFO.brandName}, saya ingin bertanya mengenai layanan.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[#F28C28]"
            >
              WhatsApp: {COMPANY_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
