import React from 'react';
import { MessageCircle, Instagram, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0D4C6B] pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-3 text-sm font-semibold text-[#F59E0B]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
              {BUSINESS_INFO.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <nav
              aria-label="Navigasi footer"
              className="mt-3 flex flex-col space-y-2 text-sm text-white/75"
            >
              <a href="#beranda" className="hover:text-[#F59E0B]">
                Beranda
              </a>
              <a href="#tentang" className="hover:text-[#F59E0B]">
                Tentang Kami
              </a>
              <a href="#layanan" className="hover:text-[#F59E0B]">
                Layanan Transportasi
              </a>
              <a href="#rute" className="hover:text-[#F59E0B]">
                Rute Perjalanan
              </a>
              <a href="#paket" className="hover:text-[#F59E0B]">
                Paket Wisata
              </a>
              <a href="#armada" className="hover:text-[#F59E0B]">
                Armada
              </a>
              <a href="#galeri" className="hover:text-[#F59E0B]">
                Galeri
              </a>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Kontak Admin</h3>
            <ul className="mt-3 space-y-2.5 text-xs text-white/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_INFO.operationalArea}</span>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </li>
            </ul>

            <div className="mt-4">
              <a
                href={buildWhatsAppUrl(
                  `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan perjalanan.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0D4C6B] transition hover:bg-[#D97706] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BUSINESS_INFO.name}.
          </p>
          <p>Mockup Company Profile &amp; Travel Booking</p>
        </div>
      </div>
    </footer>
  );
};
