export type GalleryCategory =
  | 'Semua'
  | 'Body & Cat'
  | 'Velg'
  | 'Interior & Detailing';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  description: string;
  mode: 'compare' | 'single';
  beforeImage?: string;
  afterImage: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Poles cat kap mesin',
    category: 'Body & Cat',
    description:
      'Menghilangkan noda kusam dan swirl mark pada kap mesin menjadi kilap wet-look.',
    mode: 'compare',
    beforeImage: '/images/ba-paint-before.webp',
    afterImage: '/images/ba-paint-after.webp',
  },
  {
    id: 'gal-2',
    title: 'Pembersihan velg',
    category: 'Velg',
    description:
      'Mengangkat kerak debu kampas rem dan kotoran membandel hingga velg bersih berkilau.',
    mode: 'compare',
    beforeImage: '/images/ba-wheel-before.webp',
    afterImage: '/images/ba-wheel-after.webp',
  },
  {
    id: 'gal-3',
    title: 'Interior cleaning jok',
    category: 'Interior & Detailing',
    description:
      'Perawatan dan pembersihan jok kulit serta panel interior agar kabin kembali bersih dan nyaman.',
    mode: 'single',
    afterImage: '/images/service-interior.webp',
  },
  {
    id: 'gal-4',
    title: 'Detailing & aplikasi coating',
    category: 'Body & Cat',
    description:
      'Pengerjaan detail celah eksterior dan perlindungan cat dengan lapisan nano coating.',
    mode: 'single',
    afterImage: '/images/service-coating.webp',
  },
];
