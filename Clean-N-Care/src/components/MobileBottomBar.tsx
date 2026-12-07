import React from 'react';
import { Wrench, Layers, Calendar, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

export const MobileBottomBar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin reservasi layanan salon mobil.`
  );

  const navItems: Array<{
    id: SectionId;
    label: string;
    href: string;
    icon: React.ReactNode;
    isMatch: boolean;
  }> = [
    {
      id: 'layanan',
      label: 'Layanan',
      href: '#layanan',
      icon: <Wrench className="h-5 w-5" />,
      isMatch: activeId === 'layanan' || activeId === 'galeri',
    },
    {
      id: 'paket',
      label: 'Paket',
      href: '#paket',
      icon: <Layers className="h-5 w-5" />,
      isMatch: activeId === 'paket',
    },
    {
      id: 'reservasi',
      label: 'Booking',
      href: '#reservasi',
      icon: <Calendar className="h-5 w-5" />,
      isMatch: activeId === 'reservasi' || activeId === 'lokasi',
    },
  ];

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#1B2128]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 items-center gap-1.5">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setActiveId(item.id)}
            aria-current={item.isMatch ? 'page' : undefined}
            className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[11px] transition active:scale-95 ${
              item.isMatch
                ? 'bg-white/10 font-bold text-white'
                : 'font-semibold text-white/70 hover:text-white'
            }`}
          >
            {item.isMatch && (
              <span
                aria-hidden="true"
                className="absolute top-0.5 h-0.5 w-6 rounded-full bg-[#F5C518]"
              />
            )}
            <span className={item.isMatch ? 'text-[#F5C518]' : 'text-white/70'}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}

        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg bg-[#1747C9] px-1 py-1 text-[11px] font-bold text-white transition active:scale-95 active:bg-[#1239A6]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
