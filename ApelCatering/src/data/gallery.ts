export type GalleryCategory =
  | 'Semua'
  | 'Nasi Kotak'
  | 'Prasmanan'
  | 'Tumpeng'
  | 'Snack & Packaging';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  description: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Nasi Kotak Paket Lengkap',
    category: 'Nasi Kotak',
    description: 'Penyajian nasi kotak rapi dengan kemasan kraft higienis siap antar.',
    image: '/images/hero-nasikotak.webp',
  },
  {
    id: 'gal-2',
    title: 'Setup Prasmanan Indoor',
    category: 'Prasmanan',
    description: 'Penataan meja prasmanan dan chafing dish untuk acara kantor & keluarga.',
    image: '/images/prasmanan-1.webp',
  },
  {
    id: 'gal-3',
    title: 'Nasi Tumpeng Tradisional',
    category: 'Tumpeng',
    description: 'Tumpeng nasi kuning dengan lauk lengkap dan hiasan daun pisang segar.',
    image: '/images/tumpeng-1.webp',
  },
  {
    id: 'gal-4',
    title: 'Paket Spesial Ayam Bakar',
    category: 'Nasi Kotak',
    description: 'Nasi kotak ayam bakar bumbu meresap lengkap dengan lalapan dan sambal.',
    image: '/images/paket-spesial.webp',
  },
  {
    id: 'gal-5',
    title: 'Paket Premium Rendang',
    category: 'Nasi Kotak',
    description: 'Hidangan rendang daging sapi empuk untuk tamu VIP dan acara resmi.',
    image: '/images/paket-premium.webp',
  },
  {
    id: 'gal-6',
    title: 'Snack Box & Packaging Rapi',
    category: 'Snack & Packaging',
    description: 'Aneka jajanan pasar dan kue modern dalam kemasan box higienis.',
    image: '/images/snack-box.webp',
  },
  {
    id: 'gal-7',
    title: 'Nasi Kotak Paket Hemat',
    category: 'Nasi Kotak',
    description: 'Menu harian dan acara pengajian dengan porsi pas dan rasa lezat.',
    image: '/images/paket-hemat.webp',
  },
  {
    id: 'gal-8',
    title: 'Paket Lengkap Dua Lauk',
    category: 'Nasi Kotak',
    description: 'Kombinasi rendang dan ayam goreng rempah untuk jamuan spesial.',
    image: '/images/paket-lengkap.webp',
  },
];
