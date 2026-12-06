export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  initials: string;
  avatarBg: string;
}

/**
 * Data testimoni placeholder awal.
 * Ganti dengan ulasan asli pelanggan atau sinkronkan dengan ulasan Google Maps bisnis.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Siti Nurhaliza',
    role: 'Pelanggan — Acara Keluarga',
    rating: 5,
    quote:
      'Makanannya enak, porsinya pas, dan pelayanannya ramah. Kemasan juga rapi dan bersih. Sangat recommended!',
    initials: 'SN',
    avatarBg: '#27833B',
  },
  {
    id: 'testi-2',
    name: 'Andi Saputra',
    role: 'Pelanggan — Rapat Kantor',
    rating: 5,
    quote:
      'Paketnya sesuai pesanan dan tiba tepat waktu sebelum acara dimulai. Semua peserta rapat puas. Terima kasih!',
    initials: 'AS',
    avatarBg: '#173D25',
  },
  {
    id: 'testi-3',
    name: 'Dewi Lestari',
    role: 'Pelanggan — Event Kantor',
    rating: 5,
    quote:
      'Kualitas rasa mantap dan konsisten, untuk acara kantor sangat cocok. Pemesanan via WhatsApp juga cepat tanggap.',
    initials: 'DL',
    avatarBg: '#D9342B',
  },
  {
    id: 'testi-4',
    name: 'Rizky Pratama',
    role: 'Pelanggan — Syukuran',
    rating: 5,
    quote:
      'Pesan tumpeng dan nasi kotak untuk syukuran rumah, lauknya hangat dan bumbunya terasa sekali. Pasti repeat order.',
    initials: 'RP',
    avatarBg: '#2E6B3E',
  },
];
