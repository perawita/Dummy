import React from 'react';
import { Logo } from './Logo';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

const NAV_LINKS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'layanan', label: 'Layanan', href: '#layanan' },
  { id: 'paket', label: 'Paket', href: '#paket' },
  { id: 'galeri', label: 'Galeri', href: '#galeri' },
  { id: 'lokasi', label: 'Lokasi', href: '#lokasi' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#11161C]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3.5 sm:px-6 lg:justify-between lg:px-8">
        <Logo variant="light" />

        {/* Desktop Navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              activeId === item.id ||
              (activeId === 'testimoni' && item.id === 'lokasi');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#F5C518] after:transition-all ${
                  isActive
                    ? 'font-semibold text-white after:w-full'
                    : 'font-medium text-white/75 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center lg:flex">
          <a
            href="#reservasi"
            onClick={() => setActiveId('reservasi')}
            className="inline-flex items-center rounded-lg bg-[#1747C9] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1239A6]"
          >
            Reservasi
          </a>
        </div>
      </div>
    </header>
  );
};
