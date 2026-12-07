export interface ContractorService {
  id: string;
  category: string;
  name: string;
  shortDesc: string;
  description: string;
  scope: string[];
  image: string;
}

export const CONTRACTOR_SERVICES: ContractorService[] = [
  {
    id: 'design',
    category: 'Perencanaan',
    name: 'Design (Desain Arsitektur)',
    shortDesc:
      'Perencanaan denah 2D, visualisasi 3D fasad & interior, gambar kerja, dan penyusunan RAB.',
    description:
      'Membantu Anda merencanakan tata ruang, tampilan bangunan, hingga rincian anggaran biaya (RAB) sebelum pengerjaan dimulai agar biaya lebih terkendali.',
    scope: [
      'Pembuatan denah tata ruang 2D & tampak 3D',
      'Gambar kerja teknis untuk panduan tukang di lapangan',
      'Penyusunan Rencana Anggaran Biaya (RAB) transparan',
    ],
    image: '/images/project-gedung.svg',
  },
  {
    id: 'build-renovasi',
    category: 'Konstruksi Utama',
    name: 'Build / Renovasi (Mulai 3 Jutaan)',
    shortDesc:
      'Jasa bangun rumah dari nol atau renovasi rumah, ruko, dan bangunan komersial mulai 3 jutaan.',
    description:
      'Layanan pembangunan rumah baru maupun renovasi total/sebagian dengan pengawasan lapangan rutin dan pilihan material sesuai anggaran Anda.',
    scope: [
      'Bangun rumah baru 1 lantai, 2 lantai, ruko, dan kos-kosan',
      'Renovasi tambah ruang, dak lantai, atap baja ringan, dan fasad',
      'Penyesuaian spesifikasi material mulai 3 jutaan/m²',
    ],
    image: '/images/hero-construction.svg',
  },
  {
    id: 'canopy-tralis',
    category: 'TBT Las',
    name: 'Canopy / Tralis (Pengelasan)',
    shortDesc:
      'Pembuatan dan pemasangan kanopi, pagar besi, tralis jendela, railing tangga, dan balkon.',
    description:
      'Pekerjaan konstruksi besi dan pengelasan presisi dengan finishing cat anti karat untuk keamanan sekaligus mempercantik tampilan rumah.',
    scope: [
      'Kanopi rangka besi hollow / baja ringan (spandek, alderon, kaca)',
      'Pagar dorong/lipat, tralis jendela, dan pintu pengaman',
      'Railing tangga, balkon, dan tangga putar custom',
    ],
    image: '/images/project-sipil.svg',
  },
  {
    id: 'interior',
    category: 'TBT Interior',
    name: 'Interior',
    shortDesc:
      'Pembuatan kitchen set, backdrop TV, lemari custom, partisi ruangan, dan plafon.',
    description:
      'Penataan interior fungsional dan rapi menggunakan material plywood/HPL berkualitas untuk dapur, ruang keluarga, kamar tidur, maupun ruang kantor.',
    scope: [
      'Kitchen set minimalis, minibar, dan kabinet custom',
      'Backdrop TV, lemari pakaian, dan partisi ruang',
      'Pemasangan plafon gypsum/PVC dan pencahayaan indirect',
    ],
    image: '/images/project-renovasi.svg',
  },
  {
    id: 'jasa-pindahan',
    category: 'TBT Mover',
    name: 'Jasa Pindahan',
    shortDesc:
      'Layanan angkut dan pindahan barang rumah tangga, kos, maupun kantor secara aman dan rapi.',
    description:
      'Mempermudah proses pindahan Anda sebelum atau sesudah renovasi dengan tenaga angkut berpengalaman serta armada yang siap melayani area Tangerang & Jabodetabek.',
    scope: [
      'Pindahan rumah, apartemen, ruko, dan perkantoran',
      'Bongkar muat perabotan dan penataan di lokasi tujuan',
      'Penjadwalan fleksibel mengikuti kesiapan proyek',
    ],
    image: '/images/project-infrastruktur.svg',
  },
  {
    id: 'pest-control',
    category: 'TBT Pest Control',
    name: 'Pest Control (Jasa Anti Rayap)',
    shortDesc:
      'Perlindungan bangunan pra-konstruksi dan pasca-konstruksi dari serangan rayap dan hama.',
    description:
      'Penanganan hama rayap tanah maupun rayap kayu untuk melindungi struktur atap, kusen, dan furnitur interior rumah Anda secara menyeluruh.',
    scope: [
      'Injeksi anti rayap pondasi & lantai (soil treatment)',
      'Penyemprotan dan proteksi kusen, plafon, serta kitchen set',
      'Pencegahan rayap sebelum pemasangan interior baru',
    ],
    image: '/images/project-teknis.svg',
  },
  {
    id: 'bor-sumur',
    category: 'TBT Sumur Bor',
    name: 'Bor Sumur',
    shortDesc:
      'Jasa pengeboran sumur air bersih, pemasangan pipa casing, dan instalasi pompa jet pump.',
    description:
      'Solusi penyediaan sumber air bersih rumah tangga maupun bangunan usaha dengan kedalaman sesuai kondisi lapisan tanah di wilayah Tangerang.',
    scope: [
      'Pengeboran sumur dangkal hingga sumur dalam',
      'Pemasangan pipa casing PVC standar dan saringan air',
      'Instalasi pompa jet pump/submersible dan jalur toren air',
    ],
    image: '/images/doc-lapangan.svg',
  },
  {
    id: 'perbaikan-rumah',
    category: 'Perawatan',
    name: 'Segala Bentuk Perbaikan Rumah',
    shortDesc:
      'Menangani perbaikan skala besar maupun kecil: atap bocor, keramik, cat, saluran, & listrik.',
    description:
      'Tidak perlu bingung mencari tukang untuk perbaikan mendesak maupun perawatan rutin—tim kami siap menangani pekerjaan kecil hingga besar.',
    scope: [
      'Perbaikan atap bocor, waterproofing dak, dan talang air',
      'Ganti keramik pecah, plester aci, dan pengecatan ulang',
      'Perbaikan saluran mampet, keran, pintu, dan instalasi ringan',
    ],
    image: '/images/project-renovasi.svg',
  },
];
