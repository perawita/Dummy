import React from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

const NAV_LINKS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'katalog', label: 'Menu & Paket', href: '#katalog' },
  { id: 'galeri', label: 'Galeri', href: '#galeri' },
  { id: 'testimoni', label: 'Testimoni', href: '#testimoni' },
  { id: 'lokasi', label: 'Lokasi', href: '#lokasi' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai paket catering dan ketersediaan jadwal.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#173D25]/10 bg-[#FFF9F1]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3.5 sm:px-6 lg:justify-between lg:px-8">
        <Logo variant="dark" />

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              activeId === item.id ||
              (activeId === 'kalkulator' && item.id === 'katalog');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#27833B] after:transition-all ${
                  isActive
                    ? 'font-semibold text-[#173D25] after:w-full'
                    : 'font-medium text-[#526052] hover:text-[#173D25] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#27833B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#173D25] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27833B]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Pesan via WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
};
