export interface ServiceItem {
  id: string;
  name: string;
  shortDesc: string;
  image: string;
  highlights: string[];
  details: string;
  estimatedDuration: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cuci-mobil',
    name: 'Cuci Mobil',
    shortDesc: 'Pembersihan eksterior menggunakan produk perawatan yang sesuai.',
    image: '/images/service-wash.webp',
    highlights: [
      'Snow foam pH-netral aman untuk cat & coating',
      'Pembersihan kolong roda, velg, dan sela bodi',
      'Pengeringan microfiber lembut bebas baret halus',
    ],
    details:
      'Pembersihan eksterior menyeluruh dengan metode two-bucket dan snow foam premium untuk mengangkat debu serta kotoran jalanan tanpa menggores pernis cat.',
    estimatedDuration: '45 – 60 menit',
  },
  {
    id: 'detailing',
    name: 'Detailing',
    shortDesc: 'Pembersihan menyeluruh dan perawatan detail eksterior serta interior.',
    image: '/images/service-detailing.webp',
    highlights: [
      'Pembersihan celah emblem, grill, engsel pintu & ruang mesin',
      'Dekontaminasi aspal, jamur kaca, dan noda membandel',
      'Perawatan trim plastik dan karet agar tampak segar kembali',
    ],
    details:
      'Perawatan mendalam hingga ke bagian terkecil eksterior maupun interior yang sering terlewat pada pencucian biasa, mengembalikan kebersihan mobil secara menyeluruh.',
    estimatedDuration: '3 – 5 jam',
  },
  {
    id: 'coating',
    name: 'Coating',
    shortDesc: 'Perlindungan permukaan cat untuk membantu menjaga kilau kendaraan.',
    image: '/images/service-coating.webp',
    highlights: [
      'Lapisan pelindung nano ceramic dengan efek hidrofobik',
      'Melindungi cat dari sinar UV, hujan asam, dan kotoran',
      'Kilau mendalam (wet-look) dan memudahkan pencucian harian',
    ],
    details:
      'Aplikasi lapisan pelindung permukaan cat setelah proses persiapan permukaan, membantu menjaga warna tetap cerah dan tahan lebih lama.',
    estimatedDuration: '1 hari kerja',
  },
  {
    id: 'poles',
    name: 'Poles',
    shortDesc: 'Perawatan permukaan cat untuk mengembalikan tampilan kilap kendaraan.',
    image: '/images/service-polish.webp',
    highlights: [
      'Mengurangi swirl mark (baret halus) dan oksidasi cat kusam',
      'Proses multi-step polishing dengan mesin dual-action',
      'Mengembalikan kejernihan refleksi dan kilap bodi mobil',
    ],
    details:
      'Koreksi permukaan cat menggunakan compound dan polish bertahap untuk menyamarkan baret halus serta memulihkan kilap asli kendaraan.',
    estimatedDuration: '4 – 6 jam',
  },
  {
    id: 'interior-cleaning',
    name: 'Interior Cleaning',
    shortDesc: 'Pembersihan jok, perawatan dashboard, karpet, dan kabin mobil.',
    image: '/images/service-interior.webp',
    highlights: [
      'Deep vacuum dan pembersihan noda pada jok kain maupun kulit',
      'Perawatan dashboard, door trim, dan konsol bebas lengket',
      'Pembersihan karpet dasar dan penyegaran udara kabin',
    ],
    details:
      'Perawatan kabin menyeluruh agar jok, dashboard, karpet, dan plafon bersih, higienis, serta nyaman digunakan untuk perjalanan harian maupun keluarga.',
    estimatedDuration: '2 – 3 jam',
  },
];
