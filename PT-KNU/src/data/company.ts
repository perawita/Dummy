/**
 * Data resmi PT. KAMULA NUSA UNGGUL — Tukang Bangunan Tangerang (TBT).
 */

export const COMPANY_INFO = {
  name: 'PT. KAMULA NUSA UNGGUL',
  brandName: 'Tukang Bangunan Tangerang (TBT)',
  shortName: 'TBT · PT. KNU',
  tagline: 'Bangun Rumah atau Renovasi Rumah Mulai 3 Jutaan.',
  heroTitle: 'Bangun & Renovasi Rumah Mulai 3 Jutaan.',
  heroDescription:
    'Tukang Bangunan Tangerang (TBT) di bawah naungan PT. KAMULA NUSA UNGGUL melayani jasa desain, bangun & renovasi, pengelasan, interior, bor sumur, anti rayap, pindahan, hingga perbaikan rumah skala kecil maupun besar.',
  whatsappNumber: '6289638779870',
  whatsappDisplay: '+62 896-3877-9870',
  websiteUrl: 'https://mytbt.id',
  websiteDisplay: 'mytbt.id',
  instagramHandle: '@tukangbangunan_tangerang',
  instagramUrl:
    'https://www.instagram.com/tukangbangunan_tangerang?avpt=c3E5OGNuc2pkMHg=',
  email: 'info@mytbt.id',
  address:
    'Jl. Zeta Raya No. 84, Cimone, Karawaci Baru, Kota Tangerang, Banten',
  serviceArea: 'Kota Tangerang, Kabupaten Tangerang, Tangerang Selatan, & Jabodetabek',
  operationalHours: 'Senin – Sabtu, 08.00 – 17.00 WIB (Survei sesuai janji)',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Zeta+Raya+No.+84+Cimone+Karawaci+Baru+Kota+Tangerang',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Jl.+Zeta+Raya+No.+84,+Cimone,+Karawaci,+Kota+Tangerang&output=embed',

  about: {
    history:
      'Tukang Bangunan Tangerang (TBT) adalah layanan konstruksi, renovasi, dan pemeliharaan properti terintegrasi yang beroperasi di bawah badan hukum PT. KAMULA NUSA UNGGUL dan berpusat di Cimone, Karawaci, Kota Tangerang.',
    description:
      'Mulai dari perencanaan desain 2D/3D dan penyusunan RAB, pembangunan rumah baru, renovasi, pengelasan kanopi/tralis, interior, pengeboran sumur, anti rayap, jasa pindahan, hingga perbaikan rumah skala kecil maupun besar—semuanya ditangani dalam satu tim terkoordinasi.',
    vision:
      'Menjadi mitra konstruksi, renovasi, dan perawatan bangunan terpercaya bagi pemilik rumah, pelaku usaha, dan instansi di Tangerang serta Jabodetabek.',
    missions: [
      'Memberikan kejelasan biaya sejak awal melalui survei lokasi dan penyusunan Rencana Anggaran Biaya (RAB) yang transparan.',
      'Menghadirkan layanan menyeluruh dari tahap desain hingga perbaikan rumah harian dengan standar pengerjaan rapi.',
      'Menjaga ketepatan waktu pelaksanaan dan komunikasi aktif mulai dari konsultasi hingga serah terima proyek.',
    ],
    workflow: [
      { step: '01', title: 'Konsultasi Awal', desc: 'Diskusi kebutuhan pekerjaan dan estimasi anggaran via WhatsApp.' },
      { step: '02', title: 'Survei Lokasi', desc: 'Pengecekan kondisi bangunan dan pengukuran langsung di lapangan.' },
      { step: '03', title: 'Desain & RAB', desc: 'Penyusunan gambar kerja, spesifikasi material, dan rincian biaya.' },
      { step: '04', title: 'Pengerjaan & Monitoring', desc: 'Pelaksanaan oleh tim ahli dengan laporan progres berkala.' },
      { step: '05', title: 'Serah Terima', desc: 'Pemeriksaan akhir bersama pemilik hingga hasil sesuai kesepakatan.' },
    ],
    legalities: [
      'Badan Hukum Resmi: PT. KAMULA NUSA UNGGUL',
      'Kantor Operasional: Jl. Zeta Raya No. 84, Cimone, Karawaci Baru, Tangerang',
      'Website Resmi: mytbt.id',
    ],
  },

  partnership: {
    summary:
      'Bingung mau renovasi atau bangun rumah? Percayakan pada kami. Kami juga terbuka untuk kerja sama proyek komersial, kantor, kontrakan, maupun kemitraan suplai material.',
    types: [
      {
        title: 'Bangun & Renovasi Properti',
        desc: 'Pengerjaan rumah tinggal, ruko, kos-kosan, dan kantor mulai 3 jutaan/m² sesuai spesifikasi.',
      },
      {
        title: 'Paket Perbaikan & Maintenance Berkala',
        desc: 'Layanan perbaikan atap, cat, listrik, plumbing, las kanopi, dan anti rayap.',
      },
      {
        title: 'Kemitraan Subkontraktor & Material',
        desc: 'Kolaborasi penyediaan material bangunan dan tenaga spesialis proyek di Tangerang.',
      },
    ],
    steps: [
      'Hubungi tim TBT via WhatsApp (+62 896-3877-9870) atau formulir di samping.',
      'Jadwalkan survei lokasi di area Tangerang dan sekitarnya.',
      'Terima rincian desain/RAB transparan sebelum pengerjaan dimulai.',
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
