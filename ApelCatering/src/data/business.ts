/**
 * Konfigurasi data bisnis Apel Catering.
 * Pemilik bisnis dapat memperbarui nomor WhatsApp, alamat, jam operasional,
 * koordinat Google Maps, dan akun media sosial di file ini tanpa mengubah UI.
 */

export const BUSINESS_INFO = {
  name: 'Apel Catering',
  tagline: 'Lezatnya Kebersamaan, Bersama Apel Catering',
  description:
    'Menyajikan hidangan berkualitas dengan rasa istimewa, higienis, dan pengantaran tepat waktu untuk acara keluarga, kantor, hingga event spesial Anda.',
  whatsappNumber: '6281288700200', // Format internasional tanpa '+' untuk wa.me
  whatsappDisplay: '0812-8870-0200',
  instagramHandle: '@apel.catering',
  instagramUrl: 'https://instagram.com/apel.catering?utm_medium=copy_link',
  address:
    'Jl. Sengkaling Indah 1 No.72, Sengkaling, Mulyoagung, Kec. Dau, Kabupaten Malang, Jawa Timur 65151',
  serviceArea: 'Kami melayani pengiriman di seluruh area Malang, Batu, dan sekitarnya.',
  operationalHours: 'Setiap hari, 08.30 – 16.00 WIB',
  deliveryInfo: {
    title: 'Siap Antar ke Lokasi Anda!',
    summary:
      'Tersedia layanan antar langsung ke lokasi acara maupun ambil di tempat (pickup) sesuai jadwal.',
    minOrderNote: 'Untuk pemesanan dalam jumlah besar, minimal 10 box.',
    leadTimeNote: 'Disarankan pemesanan minimal H-2 sebelum hari acara.',
  },
  // Titik koordinat Google Maps resmi Apel Catering
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=-7.9130257,112.5862665&z=17&output=embed',
  googleMapsUrl:
    'https://www.google.com/maps/place/Apel+Catering/@-7.9130257,112.5862665,845m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e78819ed0811ead:0x175025527dbb030a!8m2!3d-7.9130257!4d112.5862665!16s%2Fg%2F1hcb3v2mf',
  googleReviewsUrl:
    'https://www.google.com/maps/place/Apel+Catering/@-7.9130257,112.5862665,845m/data=!3m2!1e3!4b1!4m6!3m5!1s0x2e78819ed0811ead:0x175025527dbb030a!8m2!3d-7.9130257!4d112.5862665!16s%2Fg%2F1hcb3v2mf',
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
