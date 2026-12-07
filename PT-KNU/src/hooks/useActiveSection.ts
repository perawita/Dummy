import { useEffect, useState } from 'react';

const SECTION_IDS = [
  'beranda',
  'tentang',
  'layanan',
  'portofolio',
  'dokumentasi',
  'kerjasama',
  'kontak',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function useActiveSection(): [SectionId, (id: SectionId) => void] {
  const [activeId, setActiveId] = useState<SectionId>('beranda');

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const offset = 130;

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId('kontak');
        return;
      }

      let current: SectionId = 'beranda';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (scrollY >= el.offsetTop - offset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return [activeId, setActiveId];
}
