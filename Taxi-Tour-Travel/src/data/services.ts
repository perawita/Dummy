export interface TransportService {
  id: string;
  category: string;
  name: string;
  shortDesc: string;
  description: string;
  usageNotes: string[];
  image: string;
}

export const TRANSPORT_SERVICES: TransportService[] = [
  {
    id: 'antar-jemput-bandara',
    category: 'Airport Transfer',
    name: 'Antar-Jemput Bandara',
    shortDesc:
      'Layanan penjemputan dan pengantaran ke bandara tepat waktu sesuai jadwal penerbangan.',
    description:
      'Memastikan Anda tiba di bandara tanpa terburu-buru atau langsung dijemput di terminal kedatangan menuju alamat tujuan atau hotel.',
    usageNotes: [
      'Penjemputan menyesuaikan jadwal penerbangan',
      'Tersedia untuk perorangan, keluarga, maupun rombongan',
      'Bantuan penataan bagasi selama perjalanan',
    ],
    image: '/images/fleet-mpv.svg',
  },
  {
    id: 'transportasi-dalam-kota',
    category: 'City Transport',
    name: 'Transportasi Dalam Kota',
    shortDesc:
      'Mobilitas harian dalam kota untuk keperluan bisnis, keluarga, acara, atau kunjungan.',
    description:
      'Solusi perjalanan praktis di dalam kota tanpa perlu repot mencari parkir atau mengatur rute sendiri.',
    usageNotes: [
      'Fleksibel untuk beberapa titik tujuan dalam satu hari',
      'Cocok untuk tamu dinas, acara keluarga, atau belanja',
      'Didampingi pengemudi yang memahami jalur dalam kota',
    ],
    image: '/images/tour-kota.svg',
  },
  {
    id: 'transportasi-antar-kota',
    category: 'Intercity Travel',
    name: 'Transportasi Antar-Kota',
    shortDesc:
      'Perjalanan antar-kota secara langsung (door-to-door) dengan kenyamanan penuh.',
    description:
      'Perjalanan jarak menengah hingga jauh antar-kota dengan kendaraan pribadi yang nyaman dan jadwal keberangkatan fleksibel.',
    usageNotes: [
      'Penjemputan langsung dari alamat asal ke tujuan',
      'Berhenti istirahat fleksibel sesuai kebutuhan penumpang',
      'Estimasi biaya & rute diinformasikan sebelum berangkat',
    ],
    image: '/images/fleet-suv.svg',
  },
  {
    id: 'sewa-kendaraan-pengemudi',
    category: 'Car Charter',
    name: 'Sewa Kendaraan dengan Pengemudi',
    shortDesc:
      'Charter harian atau multi-hari lengkap dengan pengemudi berpengalaman.',
    description:
      'Layanan sewa kendaraan dengan pengemudi untuk agenda kerja, wisata keluarga, maupun kunjungan instansi.',
    usageNotes: [
      'Pilihan durasi harian, full-day, atau beberapa hari',
      'Pengemudi ramah, rapi, dan berpengalaman',
      'Ketersediaan kendaraan dikonfirmasi via WhatsApp',
    ],
    image: '/images/fleet-mpv.svg',
  },
  {
    id: 'transportasi-rombongan',
    category: 'Group Transport',
    name: 'Transportasi untuk Rombongan',
    shortDesc:
      'Armada berkapasitas besar untuk rombongan keluarga, outing kantor, atau komunitas.',
    description:
      'Menyediakan kendaraan tipe van/minibus atau kombinasi beberapa unit agar seluruh rombongan dapat berangkat bersama dengan nyaman.',
    usageNotes: [
      'Kapasitas lega untuk penumpang dan barang bawaan',
      'Cocok untuk study tour, ziarah, atau family gathering',
      'Koordinasi titik kumpul yang rapi',
    ],
    image: '/images/fleet-van.svg',
  },
  {
    id: 'perjalanan-khusus',
    category: 'Custom Trip',
    name: 'Layanan Perjalanan Khusus',
    shortDesc:
      'Penjadwalan rute dan kebutuhan perjalanan khusus sesuai permintaan pelanggan.',
    description:
      'Kebutuhan transportasi khusus seperti perjalanan VIP, acara pernikahan, atau pendampingan tamu perusahaan.',
    usageNotes: [
      'Itinerary dan jam penjemputan dapat disesuaikan',
      'Konsultasi kebutuhan kendaraan dan rute langsung dengan admin',
      'Fleksibel untuk keperluan pribadi maupun korporat',
    ],
    image: '/images/tour-alam.svg',
  },
];
