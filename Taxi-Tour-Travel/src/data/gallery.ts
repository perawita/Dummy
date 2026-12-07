export type GalleryCategory = 'Semua' | 'Armada' | 'Perjalanan' | 'Destinasi';

export interface TravelGalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  caption: string;
  image: string;
}

export const TRAVEL_GALLERY: TravelGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Kesiapan Armada MPV Bersih & Terawat',
    category: 'Armada',
    caption:
      'Pemeriksaan kebersihan kabin dan kesiapan kendaraan sebelum penjemputan penumpang.',
    image: '/images/fleet-mpv.svg',
  },
  {
    id: 'gal-2',
    title: 'Perjalanan Wisata Alam & Keluarga',
    category: 'Destinasi',
    caption:
      'Dokumentasi perjalanan menuju destinasi wisata alam dengan jadwal yang fleksibel.',
    image: '/images/tour-alam.svg',
  },
  {
    id: 'gal-3',
    title: 'Transportasi Rombongan Kapasitas Besar',
    category: 'Armada',
    caption:
      'Armada van untuk perjalanan rombongan, family gathering, dan agenda kerja.',
    image: '/images/fleet-van.svg',
  },
  {
    id: 'gal-4',
    title: 'Layanan Antar-Jemput & City Tour',
    category: 'Perjalanan',
    caption:
      'Mobilitas dalam kota maupun antar-jemput bandara tepat waktu sesuai jadwal.',
    image: '/images/tour-kota.svg',
  },
];
