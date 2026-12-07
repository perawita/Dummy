import React from 'react';
import { Logo } from './Logo';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

const NAV_LINKS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'layanan', label: 'Layanan', href: '#layanan' },
  { id: 'portofolio', label: 'Portofolio', href: '#portofolio' },
  { id: 'dokumentasi', label: 'Dokumentasi', href: '#dokumentasi' },
  { id: 'kerjasama', label: 'Kerja Sama', href: '#kerjasama' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#102438]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3.5 sm:px-6 lg:justify-between lg:px-8">
        <Logo variant="light" />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#F28C28] after:transition-all ${
                  isActive
                    ? 'font-bold text-white after:w-full'
                    : 'font-medium text-white/75 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href="#kontak"
            onClick={() => setActiveId('kontak')}
            className="inline-flex items-center rounded-lg bg-[#F28C28] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#D97719]"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </header>
  );
};
