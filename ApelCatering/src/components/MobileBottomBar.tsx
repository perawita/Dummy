import React from 'react';
import { UtensilsCrossed, Calculator, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

export const MobileBottomBar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const quickWaUrl = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin memesan catering. Mohon informasi ketersediaan paket.`
  );

  const navItems: Array<{
    id: SectionId;
    label: string;
    href: string;
    icon: React.ReactNode;
    isMatch: boolean;
  }> = [
    {
      id: 'katalog',
      label: 'Menu',
      href: '#katalog',
      icon: <UtensilsCrossed className="h-5 w-5" />,
      isMatch:
        activeId === 'katalog' ||
        activeId === 'galeri' ||
        activeId === 'testimoni',
    },
    {
      id: 'kalkulator',
      label: 'Hitung',
      href: '#kalkulator',
      icon: <Calculator className="h-5 w-5" />,
      isMatch: activeId === 'kalkulator',
    },
    {
      id: 'lokasi',
      label: 'Lokasi',
      href: '#lokasi',
      icon: <MapPin className="h-5 w-5" />,
      isMatch: activeId === 'lokasi',
    },
  ];

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#173D25]/15 bg-[#FFF9F1]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-4px_20px_rgba(23,61,37,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 items-center gap-1.5">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setActiveId(item.id)}
            aria-current={item.isMatch ? 'page' : undefined}
            className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] transition active:scale-95 ${
              item.isMatch
                ? 'bg-[#EDF5EA] font-bold text-[#173D25]'
                : 'font-semibold text-[#526052] hover:text-[#173D25]'
            }`}
          >
            {item.isMatch && (
              <span
                aria-hidden="true"
                className="absolute top-0.5 h-0.5 w-6 rounded-full bg-[#27833B]"
              />
            )}
            <span className={item.isMatch ? 'text-[#27833B]' : 'text-[#526052]'}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}

        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#27833B] px-1 py-1 text-[11px] font-semibold text-white shadow-sm transition active:scale-95 active:bg-[#173D25]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
