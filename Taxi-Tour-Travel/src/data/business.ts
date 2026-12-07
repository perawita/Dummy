/**
 * Konfigurasi bisnis TAXI TOUR TRAVEL BY PAJRI.
 * Nomor WhatsApp dan nama bisnis berasal dari data yang diberikan.
 * Area operasional, alamat, jam pelayanan, dan Instagram adalah placeholder
 * hingga dikonfirmasi langsung oleh pemilik bisnis.
 */

export const BUSINESS_INFO = {
  name: 'TAXI TOUR TRAVEL BY PAJRI',
  shortName: 'BY PAJRI',
  tagline: 'Perjalanan Nyaman, Aman, dan Terjadwal Bersama Pengemudi Berpengalaman.',
  description:
    'Layanan transportasi antar-jemput bandara, perjalanan dalam & antar-kota, sewa kendaraan dengan pengemudi, serta paket perjalanan wisata.',
  whatsappNumber: '6282266421448',
  whatsappDisplay: '+62 822-6642-1448',
  // Placeholder — lengkapi dengan data resmi dari pemilik bisnis
  instagramHandle: '@taxitourtravel.pajri (Konfirmasi)',
  instagramUrl: 'https://instagram.com',
  operationalArea: 'Area Operasional (Menunggu Konfirmasi Kota/Wilayah Resmi)',
  operationalHours: 'Setiap hari sesuai jadwal reservasi (Konfirmasi via WhatsApp)',
  googleMapsUrl: 'https://maps.google.com/?q=Indonesia',
  googleMapsEmbedUrl: 'https://www.google.com/maps?q=Indonesia&output=embed',

  about: {
    profile:
      'TAXI TOUR TRAVEL BY PAJRI hadir untuk membantu wisatawan, keluarga, rombongan, maupun keperluan dinas mendapatkan layanan transportasi yang nyaman, tepat waktu, dan mudah dipesan.',
    commitment:
      'Dengan kendaraan yang terawat dan pengemudi yang memahami rute perjalanan, kami berupaya memberikan pengalaman perjalanan yang aman, tenang, dan fleksibel sesuai kebutuhan Anda.',
    highlights: [
      'Penjemputan tepat waktu sesuai jadwal yang disepakati',
      'Armada bersih, terawat, dan ber-AC',
      'Komunikasi & pemesanan langsung dengan admin via WhatsApp',
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
