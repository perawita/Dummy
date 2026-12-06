import { ArrowDown, ChefHat, MessageCircle, ShieldCheck, Star, Truck } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin memesan catering untuk acara saya.`
  );

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24"
    >
      {/* Subtle organic radial glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#EDF5EA] blur-3xl opacity-70 -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EDF5EA] border border-[#D5E4CE] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#173D25]">
              <ChefHat className="w-4 h-4 text-[#27833B]" aria-hidden="true" />
              <span>Catering Lezat &amp; Terpercaya</span>
            </div>

            <h1 className="font-serif font-bold tracking-tight text-[#173D25] leading-[1.12]">
              <span className="block text-4xl sm:text-5xl lg:text-[3.5rem]">
                Apel Catering
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-[2.35rem] mt-2 font-sans font-bold">
                Solusi Terbaik untuk{' '}
                <span className="text-[#D9342B] block sm:inline">Setiap Acara Anda</span>
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#526052] max-w-xl leading-relaxed">
              Menyajikan hidangan berkualitas dengan rasa istimewa, untuk acara keluarga, kantor,
              hingga event spesial Anda.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#27833B] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#173D25] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B] focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#D5E4CE] px-6 py-3.5 text-base font-semibold text-[#173D25] shadow-xs transition-all hover:bg-[#EDF5EA] hover:border-[#27833B]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#27833B]"
              >
                <span>Lihat Katalog Paket</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5DEC9]/80">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EDF5EA] text-[#27833B] shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold text-[#173D25] leading-snug">
                  Rasa Lezat &amp; Higienis
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EDF5EA] text-[#27833B] shrink-0">
                  <Truck className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold text-[#173D25] leading-snug">
                  Pengantaran Tepat Waktu
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#EDF5EA] text-[#27833B] shrink-0">
                  <Star className="w-5 h-5 fill-[#27833B]" aria-hidden="true" />
                </div>
                <span className="text-sm font-semibold text-[#173D25] leading-snug">
                  Dipercaya Banyak Pelanggan
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Featured Food Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src="/images/hero-nasikotak.jpg"
                alt="Nasi kotak unggulan Apel Catering dengan ayam goreng krispi, mie goreng, tempe, sayuran segar, dan sambal"
                className="w-full h-[300px] sm:h-[400px] lg:h-[450px] object-cover"
                loading="eager"
              />
              {/* Soft bottom gradient for readability of floating tag */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#173D25]/35 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Script badge matching mockup */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-[#173D25]/85 backdrop-blur-sm text-[#FFF9F1] px-4 py-2 rounded-2xl shadow-md -rotate-2">
                <p
                  className="text-xl sm:text-2xl leading-tight font-bold"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  Lezat, Praktis, Penuh Rasa!
                </p>
              </div>

              {/* Bottom caption pill */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 flex items-center justify-between gap-3">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-sm">
                  <p className="text-xs font-medium text-[#526052]">Menu Unggulan</p>
                  <p className="text-sm font-bold text-[#173D25]">Nasi Kotak Spesial &amp; Lengkap</p>
                </div>
                <a
                  href="#kalkulator"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#D9342B] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#b82820] transition-colors"
                >
                  Hitung Estimasi
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
