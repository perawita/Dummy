import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

const NAV_LINKS: Array<{ id: SectionId; label: string; href: string }> = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'tentang', label: 'Tentang', href: '#tentang' },
  { id: 'layanan', label: 'Layanan', href: '#layanan' },
  { id: 'rute', label: 'Rute', href: '#rute' },
  { id: 'paket', label: 'Paket', href: '#paket' },
  { id: 'armada', label: 'Armada', href: '#armada' },
  { id: 'galeri', label: 'Galeri', href: '#galeri' },
  { id: 'kontak', label: 'Kontak', href: '#kontak' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan transportasi atau paket wisata.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#0D4C6B]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3.5 sm:px-6 lg:justify-between lg:px-8">
        <Logo variant="light" />

        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#F59E0B] after:transition-all ${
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
            href={quickWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-sm font-bold text-[#142B45] transition hover:bg-[#D97706] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Pesan via WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
