export interface Testimonial {
  id: string;
  name: string;
  vehicle: string;
  rating: number;
  quote: string;
  initials: string;
  avatarBg: string;
}

/**
 * Data testimoni placeholder sementara.
 * Ganti dengan ulasan asli pelanggan Clean N Care dari Google Maps.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Budi Santoso',
    vehicle: 'Pelanggan — Toyota Camry',
    rating: 5,
    quote:
      'Pelayanan sangat memuaskan, hasilnya luar biasa! Mobil jadi kinclong lagi dan interior wangi bersih. Recommended!',
    initials: 'BS',
    avatarBg: '#0789F5',
  },
  {
    id: 'testi-2',
    name: 'Rina Wijaya',
    vehicle: 'Pelanggan — Honda CR-V',
    rating: 5,
    quote:
      'Pengerjaan detailing rapi sampai ke sela-sela pintu. Baret halus di bodi hilang setelah dipoles dan coating.',
    initials: 'RW',
    avatarBg: '#102438',
  },
  {
    id: 'testi-3',
    name: 'Dimas Pratama',
    vehicle: 'Pelanggan — Mitsubishi Xpander',
    rating: 5,
    quote:
      'Booking lewat WhatsApp cepat tanggap, harga transparan sejak awal, dan hasilnya sesuai ekspektasi.',
    initials: 'DP',
    avatarBg: '#071421',
  },
];
