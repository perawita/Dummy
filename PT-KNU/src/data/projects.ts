export type ProjectCategory =
  | 'Semua'
  | 'Build & Renovasi'
  | 'Canopy & Las'
  | 'Interior'
  | 'Bor Sumur & Teknis';

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  location: string;
  year: string;
  status: 'Selesai' | 'Berjalan';
  shortDesc: string;
  details: string;
  deliverables: string[];
  image: string;
}

/**
 * Portofolio contoh layanan TBT — PT. KAMULA NUSA UNGGUL.
 * Ganti dengan foto & data proyek aktual dari portofolio Instagram @tukangbangunan_tangerang.
 */
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    name: 'Renovasi Total & Penambahan Lantai Rumah Tinggal',
    category: 'Build & Renovasi',
    location: 'Karawaci, Kota Tangerang',
    year: '2025',
    status: 'Selesai',
    shortDesc:
      'Pekerjaan dak beton, pembaruan fasad minimalis, atap baja ringan, dan pengecatan eksterior.',
    details:
      'Renovasi menyeluruh rumah tinggal meliputi penambahan kamar tidur di lantai 2, perbaikan struktur atap, serta penataan ulang area teras depan.',
    deliverables: [
      'Pengecoran dak beton & pemasangan rangka atap baja ringan',
      'Pekerjaan plester, aci, keramik lantai, dan cat weather-shield',
      'Instalasi kelistrikan dan titik lampu baru',
    ],
    image: '/images/project-gedung.svg',
  },
  {
    id: 'proj-2',
    name: 'Pemasangan Kanopi Alderon & Pagar Besi Minimalis',
    category: 'Canopy & Las',
    location: 'Cimone, Kota Tangerang',
    year: '2025',
    status: 'Selesai',
    shortDesc:
      'Fabrikasi rangka besi hollow galvanis anti karat, atap alderon peredam panas, dan pagar dorong.',
    details:
      'Pembuatan kanopi carport dan pagar rumah custom dengan pengelasan rapi dan lapisan cat dasar anti karat.',
    deliverables: [
      'Rangka besi hollow galvanis 4x8 & 4x6',
      'Atap uPVC Alderon double layer',
      'Pagar geser minimalis & tralis jendela pengaman',
    ],
    image: '/images/project-sipil.svg',
  },
  {
    id: 'proj-3',
    name: 'Pembuatan Kitchen Set & Backdrop TV HPL',
    category: 'Interior',
    location: 'Cikokol, Tangerang',
    year: '2024',
    status: 'Selesai',
    shortDesc:
      'Desain 3D dan pemasangan kabinet dapur atas-bawah serta backdrop ruang keluarga.',
    details:
      'Penataan area dapur dan ruang keluarga menggunakan bahan multiplek finishing HPL motif kayu dan solid color.',
    deliverables: [
      'Desain 3D layout dapur & ruang keluarga',
      'Kitchen set kabinet atas-bawah + top table granit',
      'Backdrop TV dengan pencahayaan LED strip',
    ],
    image: '/images/project-renovasi.svg',
  },
  {
    id: 'proj-4',
    name: 'Pengeboran Sumur Dalam & Anti Rayap Rumah Baru',
    category: 'Bor Sumur & Teknis',
    location: 'Periuk, Kota Tangerang',
    year: '2026',
    status: 'Berjalan',
    shortDesc:
      'Pengeboran sumur air bersih, pemasangan pompa submersible, serta injeksi anti rayap pondasi.',
    details:
      'Paket persiapan utilitas rumah tinggal sebelum serah terima agar sumber air bersih lancar dan bangunan terlindungi dari rayap.',
    deliverables: [
      'Pengeboran sumur air bersih & casing pipa PVC',
      'Instalasi pompa + jalur pipa ke toren',
      'Treatment anti rayap area pondasi dan kusen',
    ],
    image: '/images/project-teknis.svg',
  },
];
