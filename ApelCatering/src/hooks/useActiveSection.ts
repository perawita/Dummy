import { useEffect, useState } from 'react';

const SECTION_IDS = [
  'beranda',
  'katalog',
  'galeri',
  'testimoni',
  'kalkulator',
  'lokasi',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(): [SectionId, (id: SectionId) => void] {
  const [activeId, setActiveId] = useState<SectionId>('beranda');

  useEffect(() => {
    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY;
      const viewportOffset = 140;

      // Jika sudah dekat paling bawah halaman, aktifkan section terakhir (lokasi)
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId('lokasi');
        return;
      }

      let current: SectionId = 'beranda';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop - viewportOffset;
        if (scrollY >= top) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveFromScroll);
  }, []);

  return [activeId, setActiveId];
}
