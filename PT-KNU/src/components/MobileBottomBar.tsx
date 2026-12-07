import React from 'react';
import { Building2, Wrench, FolderKanban, Handshake } from 'lucide-react';
import { useActiveSection, type SectionId } from '../hooks/useActiveSection';

export const MobileBottomBar: React.FC = () => {
  const [activeId, setActiveId] = useActiveSection();

  const items: Array<{
    id: SectionId;
    label: string;
    href: string;
    icon: React.ReactNode;
    isMatch: boolean;
  }> = [
    {
      id: 'tentang',
      label: 'Profil',
      href: '#tentang',
      icon: <Building2 className="h-5 w-5" />,
      isMatch: activeId === 'beranda' || activeId === 'tentang',
    },
    {
      id: 'layanan',
      label: 'Layanan',
      href: '#layanan',
      icon: <Wrench className="h-5 w-5" />,
      isMatch: activeId === 'layanan',
    },
    {
      id: 'portofolio',
      label: 'Proyek',
      href: '#portofolio',
      icon: <FolderKanban className="h-5 w-5" />,
      isMatch: activeId === 'portofolio' || activeId === 'dokumentasi',
    },
    {
      id: 'kerjasama',
      label: 'Kontak',
      href: '#kerjasama',
      icon: <Handshake className="h-5 w-5" />,
      isMatch: activeId === 'kerjasama' || activeId === 'kontak',
    },
  ];

  return (
    <nav
      aria-label="Navigasi cepat mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#102438]/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md lg:hidden"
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
                className="absolute top-0.5 h-0.5 w-6 rounded-full bg-[#F28C28]"
              />
            )}
            <span className={item.isMatch ? 'text-[#F28C28]' : 'text-white/70'}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};
