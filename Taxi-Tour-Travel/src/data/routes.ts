export interface TravelRoute {
  id: string;
  origin: string;
  destination: string;
  estimatedDuration: string;
  serviceType: string;
  notes: string;
}

/**
 * Daftar rute contoh untuk kebutuhan mockup awal.
 * Ganti dengan rute populer aktual dari TAXI TOUR TRAVEL BY PAJRI.
 */
export const TRAVEL_ROUTES: TravelRoute[] = [
  {
    id: 'route-1',
    origin: 'Pusat Kota',
    destination: 'Bandara Internasional',
    estimatedDuration: '± 45 – 60 menit',
    serviceType: 'Antar-Jemput Bandara',
    notes: 'Penjemputan 24 jam sesuai jadwal keberangkatan atau kedatangan pesawat.',
  },
  {
    id: 'route-2',
    origin: 'Area Kota / Hotel',
    destination: 'Destinasi Wisata Alam & Pegunungan',
    estimatedDuration: '± 1,5 – 2 jam',
    serviceType: 'Paket Wisata / Charter',
    notes: 'Perjalanan pulang-pergi atau full-day tour dengan pengemudi.',
  },
  {
    id: 'route-3',
    origin: 'Kota Asal',
    destination: 'Kota Tujuan (Antar-Kota)',
    estimatedDuration: '± 3 – 5 jam',
    serviceType: 'Transportasi Antar-Kota',
    notes: 'Layanan door-to-door langsung dari alamat penjemputan ke lokasi tujuan.',
  },
  {
    id: 'route-4',
    origin: 'Stasiun / Terminal',
    destination: 'Hotel / Alamat Keluarga',
    estimatedDuration: '± 30 – 45 menit',
    serviceType: 'Transportasi Dalam Kota',
    notes: 'Praktis untuk kedatangan bersama keluarga atau membawa koper.',
  },
];
