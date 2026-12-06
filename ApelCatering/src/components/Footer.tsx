import React from 'react';
import { Instagram, MessageCircle, Heart } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#173D25] pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:items-center md:text-left">
          <div className="flex max-w-sm flex-col items-center md:items-start">
            <Logo variant="light" />
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {BUSINESS_INFO.description}
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/85"
          >
            <a href="#beranda" className="hover:text-white">
              Beranda
            </a>
            <a href="#katalog" className="hover:text-white">
              Menu &amp; Paket
            </a>
            <a href="#galeri" className="hover:text-white">
              Galeri
            </a>
            <a href="#testimoni" className="hover:text-white">
              Testimoni
            </a>
            <a href="#kalkulator" className="hover:text-white">
              Kalkulator
            </a>
            <a href="#lokasi" className="hover:text-white">
              Lokasi
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${BUSINESS_INFO.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={buildWhatsAppUrl(
                `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan catering.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp ${BUSINESS_INFO.name}`}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#27833B] text-white transition hover:bg-[#2E9945]"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row">
          <p className="inline-flex items-center gap-1.5">
            <span>{BUSINESS_INFO.tagline}</span>
            <Heart className="h-3.5 w-3.5 fill-[#D9342B] text-[#D9342B]" />
          </p>
          <p>
            &copy; {year} {BUSINESS_INFO.name}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};
