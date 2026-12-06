import React from 'react';
import {
  MessageCircle,
  LayoutGrid,
  ShieldCheck,
  Truck,
  Star,
  ChefHat,
  ArrowDown,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const HeroSection: React.FC = () => {
  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin memesan catering untuk acara saya. Mohon informasi paket yang tersedia.`
  );

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#FFF9F1] pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5E4CE] bg-[#EDF5EA] px-3.5 py-1.5 text-xs font-semibold text-[#173D25] sm:text-sm">
              <ChefHat className="h-4 w-4 text-[#27833B]" />
              <span>Catering Lezat &amp; Terpercaya</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl font-bold leading-[1.14] tracking-tight text-[#173D25] sm:text-5xl lg:text-[3.35rem]">
              Apel Catering{' '}
              <span className="mt-1 block text-2xl text-[#202820] sm:text-4xl lg:text-[2.6rem]">
                Solusi Terbaik untuk
              </span>
              <span className="mt-0.5 block text-[#D9342B]">Setiap Acara Anda</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#526052] sm:text-lg">
              {BUSINESS_INFO.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#27833B] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#27833B]/20 transition-all hover:-translate-y-0.5 hover:bg-[#173D25] sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173D25]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#173D25] shadow-sm transition-all hover:border-[#27833B] hover:bg-[#EDF5EA] sm:text-base"
              >
                <LayoutGrid className="h-4 w-4 text-[#27833B]" />
                <span>Lihat Katalog Paket</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-[#173D25]/10 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF5EA] text-[#173D25]">
                  <ShieldCheck className="h-5 w-5 text-[#27833B]" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[#202820]">
                  Rasa Lezat &amp; Higienis
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF5EA] text-[#173D25]">
                  <Truck className="h-5 w-5 text-[#27833B]" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[#202820]">
                  Pengantaran Tepat Waktu
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF5EA] text-[#173D25]">
                  <Star className="h-5 w-5 text-[#27833B] fill-[#27833B]" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[#202820]">
                  Dipercaya Banyak Pelanggan
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Food Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-xl shadow-[#173D25]/10 ring-1 ring-[#173D25]/10">
              <img
                src="/images/hero-dashboard.webp"
                alt="Setup prasmanan dan hidangan catering unggulan Apel Catering untuk acara spesial"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />

              {/* Subtle editorial caption */}
              <div className="pointer-events-none absolute right-3.5 top-3.5 rounded-2xl bg-[#173D25]/85 px-3 py-1.5 text-center text-white shadow-md backdrop-blur-sm sm:right-5 sm:top-5 sm:px-4 sm:py-2">
                <p className="font-script text-lg leading-none sm:text-2xl">
                  Lezat, Praktis,
                </p>
                <p className="font-script text-lg leading-none sm:text-2xl">
                  Penuh Rasa!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
