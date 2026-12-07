export type DocCategory =
  | 'Semua'
  | 'Build & Renovasi'
  | 'Las & Kanopi'
  | 'Interior'
  | 'Perbaikan & Teknis';

export interface DocumentationItem {
  id: string;
  title: string;
  category: Exclude<DocCategory, 'Semua'>;
  caption: string;
  image: string;
}

export const DOCUMENTATION_ITEMS: DocumentationItem[] = [
  {
    id: 'doc-1',
    title: 'Survei Lokasi & Pengukuran Lapangan',
    category: 'Build & Renovasi',
    caption:
      'Pengecekan kondisi bangunan dan pengukuran langsung sebelum penyusunan RAB.',
    image: '/images/doc-lapangan.svg',
  },
  {
    id: 'doc-2',
    title: 'Pekerjaan Struktur & Pemasangan Atap',
    category: 'Build & Renovasi',
    caption:
      'Proses pengerjaan renovasi rumah dan pemasangan rangka atap baja ringan.',
    image: '/images/project-gedung.svg',
  },
  {
    id: 'doc-3',
    title: 'Pengelasan Kanopi & Pagar Besi',
    category: 'Las & Kanopi',
    caption:
      'Pemasangan rangka kanopi dan finishing cat anti karat di area carport.',
    image: '/images/project-sipil.svg',
  },
  {
    id: 'doc-4',
    title: 'Finishing Interior & Serah Terima',
    category: 'Interior',
    caption:
      'Pemasangan kitchen set, plafon, serta pengecekan akhir sebelum serah terima.',
    image: '/images/project-renovasi.svg',
  },
];
