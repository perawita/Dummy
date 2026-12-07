export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  priceLabel: string;
  shortDesc: string;
  destinations: string[];
  included: string[];
  excluded: string[];
  image: string;
}

/**
 * Katalog paket wisata contoh untuk mockup awal.
 * Sesuaikan destinasi, durasi, fasilitas, dan harga dengan paket resmi Pak Pajri.
 */
export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-city-tour',
    name: 'Paket City Tour & Kuliner',
    duration: '1 Hari (Full Day)',
    priceLabel: 'Harga sesuai konfirmasi admin',
    shortDesc:
      'Jelajahi ikon kota, pusat oleh-oleh, dan destinasi kuliner pilihan dalam satu hari perjalanan.',
    destinations: [
      'Kawasan ikon & sejarah kota',
      'Spot kuliner lokal pilihan',
      'Pusat oleh-oleh & kerajinan',
    ],
    included: [
      'Kendaraan ber-AC + pengemudi berpengalaman',
      'BBM selama rute city tour',
      'Air mineral untuk penumpang',
    ],
    excluded: [
      'Tiket masuk objek wisata & parkir',
      'Makan siang / malam peserta',
      'Pengeluaran pribadi',
    ],
    image: '/images/tour-kota.svg',
  },
  {
    id: 'pkg-alam',
    name: 'Paket Wisata Alam & Keluarga',
    duration: '1 Hari / Menginap (Custom)',
    priceLabel: 'Harga sesuai konfirmasi admin',
    shortDesc:
      'Perjalanan santai menuju kawasan wisata alam dan spot foto keluarga dengan jadwal fleksibel.',
    destinations: [
      'Kawasan wisata pegunungan / pantai',
      'Resto pemandangan alam',
      'Spot wisata keluarga',
    ],
    included: [
      'Armada MPV/SUV bersih & nyaman',
      'Pengemudi ramah & paham rute wisata',
      'Penjemputan langsung di hotel/rumah',
    ],
    excluded: [
      'Tiket masuk wisata & tol (jika ada)',
      'Akomodasi penginapan (untuk paket menginap)',
      'Konsumsi pribadi',
    ],
    image: '/images/tour-alam.svg',
  },
  {
    id: 'pkg-rombongan',
    name: 'Paket Perjalanan Rombongan / Dinas',
    duration: '1 – 3 Hari',
    priceLabel: 'Harga berdasarkan jumlah peserta & rute',
    shortDesc:
      'Pengaturan transportasi terkoordinasi untuk rombongan kantor, komunitas, atau keluarga besar.',
    destinations: [
      'Rute fleksibel sesuai itinerary rombongan',
      'Lokasi kegiatan / wisata pilihan',
      'Antar-jemput bandara atau stasiun',
    ],
    included: [
      'Armada kapasitas besar (Van / Minibus)',
      'Pengemudi profesional & koordinasi jadwal',
      'Ruang bagasi lega',
    ],
    excluded: [
      'Tiket wisata, tol, & parkir',
      'Konsumsi & penginapan peserta',
    ],
    image: '/images/fleet-van.svg',
  },
];
