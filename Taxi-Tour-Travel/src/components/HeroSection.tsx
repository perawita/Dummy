import React from 'react';
import { MessageCircle, ArrowRight, ShieldCheck, Clock, Compass } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const HeroSection: React.FC = () => {
  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan perjalanan dan ketersediaan armada.`
  );

  return (
    <section
      id="beranda"
      className="relative overflow-hidden border-b border-[#0D4C6B]/15 bg-gradient-to-br from-[#0D4C6B] via-[#11698E] to-[#0E5673] text-white"
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center border-l-2 border-[#F59E0B] pl-3 text-xs font-semibold tracking-wide text-[#FFFBF2]/90 sm:text-sm">
              <span>{BUSINESS_INFO.name}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Perjalanan Wisata &amp; Transportasi Lebih Nyaman.
            </h1>

            <p className="mt-4 max-w-[50ch] text-base leading-[1.55] text-white/85 sm:text-[17px]">
              {BUSINESS_INFO.description}
            </p>

            {/* Quick Service Tags */}
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-white">
              <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                Antar-Jemput Bandara
              </span>
              <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                Dalam &amp; Antar-Kota
              </span>
              <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                Sewa Mobil + Driver
              </span>
              <span className="rounded-md border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                Paket Wisata
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0D4C6B] shadow-md transition hover:bg-[#FBBF24] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#layanan"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20 sm:text-base"
              >
                <span>Lihat Layanan &amp; Wisata</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Bright Scenic Tourism & Travel Illustration */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-white/20 bg-[#E6F4FA] shadow-xl">
              <svg
                viewBox="0 0 800 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Ilustrasi perjalanan wisata dan armada TAXI TOUR TRAVEL BY PAJRI"
                className="aspect-[16/10] w-full"
              >
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#FFFBF2" />
                  </linearGradient>
                </defs>
                {/* Bright Tropical Sky */}
                <rect width="800" height="500" fill="url(#skyGrad)" />
                {/* Warm Sun */}
                <circle cx="635" cy="108" r="46" fill="#F59E0B" />
                <circle cx="635" cy="108" r="64" fill="#F59E0B" fillOpacity="0.2" />

                {/* Distant Coastal & Mountain Peaks */}
                <path
                  d="M0 320L170 185L320 285L485 155L665 290L800 210V365H0V320Z"
                  fill="#0EA5E9"
                  fillOpacity="0.35"
                />
                <path
                  d="M0 345L210 225L375 320L540 215L800 335V365H0V345Z"
                  fill="#11698E"
                  fillOpacity="0.55"
                />

                {/* Animated Scenic Route */}
                <path
                  d="M85 135C205 90 345 170 495 125"
                  stroke="#0D4C6B"
                  strokeWidth="3"
                  strokeDasharray="10 10"
                  className="animate-route-dash"
                />
                <circle cx="85" cy="135" r="8" fill="#F59E0B" />
                <circle cx="495" cy="125" r="8" fill="#0D4C6B" className="animate-pulse" />

                {/* Scenic Road */}
                <rect y="355" width="800" height="145" fill="#0D4C6B" />
                <path
                  d="M0 425H800"
                  stroke="#F59E0B"
                  strokeWidth="4"
                  strokeDasharray="24 20"
                  className="animate-route-dash"
                />

                {/* Modern Touring MPV / SUV with Roof Box */}
                {/* Ground Shadow */}
                <ellipse cx="420" cy="396" rx="255" ry="14" fill="#082F45" fillOpacity="0.6" />

                {/* Sleek Roof Box (Travel/Touring Identity) */}
                <path
                  d="M270 226C285 208 320 202 385 202H445C465 202 478 212 484 226H270Z"
                  fill="#0D4C6B"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <rect x="295" y="226" width="16" height="8" fill="#0D4C6B" />
                <rect x="445" y="226" width="16" height="8" fill="#0D4C6B" />

                {/* Main MPV Body */}
                <path
                  d="M168 352L178 272C184 246 206 232 238 232H468C512 232 548 258 584 294L644 316C664 324 674 342 670 364C668 374 658 380 644 380H602C594 352 568 334 538 334C508 334 482 352 474 380H308C300 352 274 334 244 334C214 334 188 352 180 380H164C154 378 156 362 168 352Z"
                  fill="#FFFFFF"
                />

                {/* Panoramic Tinted Windows */}
                <path
                  d="M202 284L212 250C216 244 224 242 234 242H316V288H202V284Z"
                  fill="#0D4C6B"
                />
                <path d="M328 242H422V288H328V242Z" fill="#0D4C6B" />
                <path
                  d="M434 242H468C496 242 526 262 548 288H434V242Z"
                  fill="#0D4C6B"
                />

                {/* Door Line & Accent */}
                <path d="M322 294V368M428 294V368" stroke="#CBD5E1" strokeWidth="2" />
                <rect x="336" y="306" width="22" height="5" rx="2.5" fill="#94A3B8" />
                <rect x="442" y="306" width="22" height="5" rx="2.5" fill="#94A3B8" />

                {/* LED Headlight & Taillight */}
                <path d="M622 318L662 328L652 340L616 330Z" fill="#F59E0B" />
                <rect x="166" y="304" width="14" height="24" rx="3" fill="#EF4444" />

                {/* Alloy Wheels */}
                <circle cx="244" cy="380" r="34" fill="#0E1F33" stroke="#F59E0B" strokeWidth="5" />
                <circle cx="244" cy="380" r="16" fill="#E2E8F0" />
                <circle cx="244" cy="380" r="6" fill="#0D4C6B" />

                <circle cx="538" cy="380" r="34" fill="#0E1F33" stroke="#F59E0B" strokeWidth="5" />
                <circle cx="538" cy="380" r="16" fill="#E2E8F0" />
                <circle cx="538" cy="380" r="6" fill="#0D4C6B" />
              </svg>
            </div>
            <p className="mt-2.5 text-xs text-white/75">
              * Ilustrasi mockup — siap diganti dengan foto armada dan dokumentasi wisata asli.
            </p>
          </div>
        </div>

        {/* Bottom Highlights Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 text-xs text-white/90 sm:grid-cols-3 sm:gap-6 sm:text-sm">
          <div className="flex items-center gap-2.5">
            <Compass className="h-4 w-4 shrink-0 text-[#F59E0B]" />
            <span>Rute Wisata &amp; Antar-Kota Fleksibel</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-[#F59E0B]" />
            <span>Penjemputan Tepat Waktu</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#F59E0B]" />
            <span>Armada Nyaman &amp; Booking Cepat</span>
          </div>
        </div>
      </div>
    </section>
  );
};
