export type PackageCategoryId = 'nasi-kotak' | 'prasmanan' | 'tumpeng' | 'snack';

export interface PackageCategory {
  id: PackageCategoryId;
  label: string;
}

export interface CateringPackage {
  id: string;
  category: PackageCategoryId;
  name: string;
  shortDesc: string;
  price: number;
  unit: string;
  minOrder: number;
  image: string;
  badge?: string;
  items: string[];
  notes?: string;
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  { id: 'nasi-kotak', label: 'Nasi Kotak / Box' },
  { id: 'prasmanan', label: 'Prasmanan' },
  { id: 'tumpeng', label: 'Tumpeng / Spesial' },
  { id: 'snack', label: 'Snack / Tambahan' },
];

/**
 * Daftar paket contoh. Harga, nama paket, dan isi menu dapat diperbarui dengan mudah di sini.
 */
export const CATERING_PACKAGES: CateringPackage[] = [
  // Nasi Kotak / Box
  {
    id: 'paket-hemat',
    category: 'nasi-kotak',
    name: 'Paket Hemat',
    shortDesc: 'Nasi + Ayam + Sayur + Sambal',
    price: 25000,
    unit: 'box',
    minOrder: 10,
    image: '/images/paket-hemat.webp',
    items: [
      'Nasi putih pulen tabur bawang goreng',
      'Ayam goreng lengkuas / krispi',
      'Tumis buncis wortel',
      'Sambal bajak khas Apel Catering',
      'Sendok, tisu, & kemasan kraft higienis',
    ],
    notes: 'Cocok untuk acara pengajian, rapat rutin, dan konsumsi panitia.',
  },
  {
    id: 'paket-spesial',
    category: 'nasi-kotak',
    name: 'Paket Spesial',
    shortDesc: 'Nasi + Ayam Bakar + Sayur',
    price: 30000,
    unit: 'box',
    minOrder: 10,
    image: '/images/paket-spesial.webp',
    badge: 'Terlaris',
    items: [
      'Nasi putih pulen hangat',
      'Ayam bakar madu / bumbu rujak',
      'Tempe goreng bumbu ketumbar',
      'Lalapan segar & urap sayur',
      'Sambal terasi segar & tisu',
    ],
    notes: 'Favorit untuk acara kantor, seminar, dan syukuran keluarga.',
  },
  {
    id: 'paket-premium',
    category: 'nasi-kotak',
    name: 'Paket Premium',
    shortDesc: 'Nasi + Rendang + Sayur',
    price: 40000,
    unit: 'box',
    minOrder: 10,
    image: '/images/paket-premium.webp',
    items: [
      'Nasi putih pulen berkualitas',
      'Rendang daging sapi empuk berbumbu',
      'Telur balado utuh',
      'Tumis capcay / sayur nangka',
      'Sambal hijau & kerupuk udang',
    ],
    notes: 'Pilihan elegan untuk tamu VIP, rapat pimpinan, dan acara resmi.',
  },
  {
    id: 'paket-lengkap',
    category: 'nasi-kotak',
    name: 'Paket Lengkap',
    shortDesc: 'Nasi + Ayam + Rendang + Sayur',
    price: 50000,
    unit: 'box',
    minOrder: 10,
    image: '/images/paket-lengkap.webp',
    badge: 'Rekomendasi',
    items: [
      'Nasi putih pulen tabur bawang goreng',
      'Rendang daging sapi pilihan',
      'Ayam goreng rempah',
      'Capcay seafood / tumis sayur',
      'Kerupuk udang, buah potong, & air mineral',
    ],
    notes: 'Menu lengkap dua lauk utama untuk kesan jamuan terbaik.',
  },

  // Prasmanan
  {
    id: 'prasmanan-silver',
    category: 'prasmanan',
    name: 'Prasmanan Silver',
    shortDesc: 'Nasi + 1 Lauk Utama + Sup + Sayur',
    price: 45000,
    unit: 'porsi',
    minOrder: 50,
    image: '/images/prasmanan-1.webp',
    items: [
      'Nasi putih',
      'Ayam rica-rica / ayam bakar',
      'Sup kimlo / sup jagung',
      'Capcay goreng',
      'Kerupuk, buah potong, & air mineral',
      'Sudah termasuk peralatan makan & meja saji',
    ],
    notes: 'Minimal pemesanan 50 porsi. Termasuk pramusaji untuk area Malang & sekitarnya.',
  },
  {
    id: 'prasmanan-gold',
    category: 'prasmanan',
    name: 'Prasmanan Gold',
    shortDesc: 'Nasi + Daging + Ayam + Sup + Dessert',
    price: 65000,
    unit: 'porsi',
    minOrder: 50,
    image: '/images/prasmanan-1.webp',
    badge: 'Favorit Event',
    items: [
      'Nasi putih & nasi goreng spesial',
      'Daging rendang / daging lada hitam',
      'Ayam goreng mentega / fillet asam manis',
      'Sup bakso / soto bening',
      'Salad buah / puding & es teh manis',
      'Lengkap peralatan chafing dish & pramusaji',
    ],
    notes: 'Ideal untuk acara lamaran, resepsi, dan gathering perusahaan.',
  },

  // Tumpeng / Spesial
  {
    id: 'tumpeng-mini',
    category: 'tumpeng',
    name: 'Tumpeng Mini Box',
    shortDesc: 'Nasi Kuning + Ayam + Orek + Telur',
    price: 35000,
    unit: 'box',
    minOrder: 15,
    image: '/images/tumpeng-1.webp',
    items: [
      'Nasi kuning gurih santan',
      'Ayam goreng serundeng',
      'Telur rawis & sambal goreng kentang',
      'Orek tempe kacang',
      'Perkedel kentang & lalapan',
    ],
    notes: 'Praktis dibagikan per orang untuk ulang tahun atau peresmian.',
  },
  {
    id: 'tumpeng-sedang',
    category: 'tumpeng',
    name: 'Tumpeng Syukuran (15 Porsi)',
    shortDesc: 'Tampah Besar + 7 Lauk Lengkap Tradisional',
    price: 450000,
    unit: 'paket',
    minOrder: 1,
    image: '/images/tumpeng-1.webp',
    badge: 'Spesial',
    items: [
      'Nasi kuning / nasi uduk bentuk kerucut (15 porsi)',
      'Ayam panggang / goreng rempah',
      'Perkedel kentang & telur balado',
      'Urap sayur & orek tempe manis',
      'Sambal terasi & hiasan tampah daun pisang',
    ],
    notes: 'Bisa request kartu ucapan syukuran atau ulang tahun.',
  },

  // Snack / Tambahan
  {
    id: 'snack-ekonomis',
    category: 'snack',
    name: 'Snack Box Ekonomis',
    shortDesc: '3 Kue Pilihan + Air Mineral',
    price: 12000,
    unit: 'box',
    minOrder: 20,
    image: '/images/snack-box.webp',
    items: [
      '1 kue gurih (risoles / pastel)',
      '2 kue manis (bolu kukus / kue lapis)',
      'Air mineral gelas',
      'Tisu & box rapi higienis',
    ],
    notes: 'Cocok untuk rapat pagi, arisan, dan pengajian.',
  },
  {
    id: 'snack-spesial',
    category: 'snack',
    name: 'Snack Box Spesial',
    shortDesc: '4 Kue Premium + Kacang + Air Mineral',
    price: 18000,
    unit: 'box',
    minOrder: 20,
    image: '/images/snack-box.webp',
    badge: 'Populer',
    items: [
      'Risoles ragout ayam / kroket',
      'Pastel sayur telur',
      'Brownies kukus / pie buah',
      'Kue lapis legit & kacang oven',
      'Air mineral botol mini 220ml',
    ],
    notes: 'Pilihan lengkap untuk seminar, workshop, dan tamu kantor.',
  },
];
