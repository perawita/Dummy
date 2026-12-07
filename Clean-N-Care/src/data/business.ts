/**
 * Konfigurasi bisnis Clean N Care — Auto Detailing & Car Salon.
 * Pemilik bisnis dapat memperbarui nomor WhatsApp, alamat, jam operasional,
 * dan tautan Google Maps di sini.
 */

export const BUSINESS_INFO = {
  name: 'Clean N Care',
  subtitle: 'Auto Detailing & Car Salon',
  tagline: 'Mobil Bersih, Perjalanan Lebih Nyaman.',
  description:
    'Layanan detailing, coating, poles, dan perawatan mobil profesional di Semarang dengan hasil maksimal dan tahan lama.',
  whatsappNumber: '6289515246500',
  whatsappDisplay: '+62 895-1524-6500',
  address:
    'Jl. Sendang Utara No. 2, Gemah, Kecamatan Pedurungan, Kota Semarang, Jawa Tengah, Indonesia.',
  googleMapsUrl: 'https://maps.google.com/maps?cid=8857518738673470568',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Jl.+Sendang+Utara+No.+2,+Gemah,+Pedurungan,+Semarang&output=embed',
  // Placeholder jam operasional — perbarui sesuai jam operasional resmi bengkel
  operationalHours: 'Senin – Minggu, 08.00 – 17.00 WIB (Konfirmasi via WhatsApp)',
  operationalHoursNote: 'Jam operasional di atas adalah placeholder; silakan konfirmasi jadwal via WhatsApp.',
  instagramUrl: '', // Belum tersedia / belum terdaftar
} as const;

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('Rp\u00A0', 'Rp')
    .replace('Rp ', 'Rp');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
