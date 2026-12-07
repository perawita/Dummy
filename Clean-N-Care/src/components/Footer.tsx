import React from 'react';
import { MessageCircle, MapPin, Clock, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#11161C] pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Col 1: Brand */}
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-3 text-sm font-semibold text-white/90">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/60">
              {BUSINESS_INFO.description}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <nav
              aria-label="Navigasi footer"
              className="mt-3 flex flex-col space-y-2.5 text-sm text-white/75"
            >
              <a href="#beranda" className="hover:text-[#F5C518]">
                Beranda
              </a>
              <a href="#layanan" className="hover:text-[#F5C518]">
                Layanan
              </a>
              <a href="#paket" className="hover:text-[#F5C518]">
                Paket Perawatan
              </a>
              <a href="#galeri" className="hover:text-[#F5C518]">
                Hasil Pengerjaan
              </a>
              <a href="#reservasi" className="hover:text-[#F5C518]">
                Reservasi
              </a>
            </nav>
          </div>

          {/* Col 3: Lokasi & Kontak */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Lokasi &amp; Kontak</h3>

            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F5C518]" />
                <span>{BUSINESS_INFO.operationalHours}</span>
              </li>
            </ul>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(
                  `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan salon mobil.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#1747C9] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1239A6]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-[#1B2128] px-4 py-2 text-xs font-bold text-white transition hover:border-[#F5C518]"
              >
                <span>Buka Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F5C518]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row with space reserved on desktop for FloatingWhatsApp */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center lg:pr-44">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. Semarang.
          </p>
          <p>{BUSINESS_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
