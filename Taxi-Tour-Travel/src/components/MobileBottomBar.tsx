import React from 'react';
import { Car, Compass, Map, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

export const MobileBottomBar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin bertanya mengenai layanan perjalanan.`
  );

  const items: Array<{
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
      icon: <Map className="h-5 w-5" />,
      isMatch: activeId === 'layanan' || activeId === 'rute',
    },
    {
      id: 'paket',
      label: 'Wisata',
      href: '#paket',
      icon: <Compass className="h-5 w-5" />,
      isMatch: activeId === 'paket' || activeId === 'galeri',
    },
    {
      id: 'armada',
      label: 'Armada',
      href: '#armada',
      icon: <Car className="h-5 w-5" />,
      isMatch: activeId === 'armada',
    },
  ];

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0D4C6B]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 items-center gap-1.5">
        {items.map((item) => (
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
                className="absolute top-0.5 h-0.5 w-6 rounded-full bg-[#F59E0B]"
              />
            )}
            <span className={item.isMatch ? 'text-[#F59E0B]' : 'text-white/70'}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}

        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-lg bg-[#F59E0B] px-1 py-1 text-[11px] font-bold text-[#142B45] transition active:scale-95"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
