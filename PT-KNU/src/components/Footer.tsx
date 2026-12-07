import React from 'react';
import { MessageCircle, MapPin, Instagram, Globe } from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/company';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#102438] pb-20 text-white lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" />
            <p className="mt-3 text-sm font-semibold text-[#F28C28]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">
              {COMPANY_INFO.heroDescription}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <nav
              aria-label="Navigasi footer"
              className="mt-3 flex flex-col space-y-2 text-sm text-white/75"
            >
              <a href="#beranda" className="hover:text-[#F28C28]">
                Beranda
              </a>
              <a href="#tentang" className="hover:text-[#F28C28]">
                Tentang Perusahaan
              </a>
              <a href="#layanan" className="hover:text-[#F28C28]">
                8 Layanan TBT
              </a>
              <a href="#portofolio" className="hover:text-[#F28C28]">
                Portofolio Proyek
              </a>
              <a href="#dokumentasi" className="hover:text-[#F28C28]">
                Dokumentasi
              </a>
              <a href="#kerjasama" className="hover:text-[#F28C28]">
                Kerja Sama &amp; Kontak
              </a>
            </nav>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white">Hubungi TBT</h3>
            <ul className="mt-3 space-y-2.5 text-xs text-white/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-[#F28C28]" />
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F28C28]"
                >
                  {COMPANY_INFO.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-4 w-4 shrink-0 text-[#F28C28]" />
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F28C28]"
                >
                  {COMPANY_INFO.websiteDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-4">
              <a
                href={buildWhatsAppUrl(
                  `Halo ${COMPANY_INFO.brandName}, saya ingin konsultasi layanan bangun / renovasi rumah.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F28C28] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D97719]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {COMPANY_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {COMPANY_INFO.brandName} &middot; {COMPANY_INFO.name}.
          </p>
          <p>Cimone, Karawaci Baru, Kota Tangerang</p>
        </div>
      </div>
    </footer>
  );
};
