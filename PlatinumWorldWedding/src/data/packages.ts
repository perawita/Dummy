export interface WeddingPackage {
  id: string;
  name: string;
  tierLabel: string;
  description: string;
  facilities: string[];
  decorScope: string;
  priceNote: string;
}

export const WEDDING_PACKAGES: WeddingPackage[] = [
  {
    id: "intimate-wedding",
    name: "Intimate Wedding",
    tierLabel: "Contoh Struktur Paket",
    description:
      "Dirancang untuk perayaan pernikahan berskala hangat bersama keluarga dekat dan sahabat inti dengan tata ruang yang rapi.",
    facilities: [
      "Koordinasi acara oleh tim Wedding Organizer",
      "Dekorasi area akad atau pemberkatan",
      "Area penerima tamu & meja registrasi",
      "Konsultasi konsep warna & rundown acara",
    ],
    decorScope: "Dekorasi backdrop intimate, rangkaian bunga, dan pencahayaan hangat.",
    priceNote: "Harga & rincian fasilitas dikonfirmasi melalui konsultasi WhatsApp.",
  },
  {
    id: "traditional-wedding",
    name: "Traditional Wedding",
    tierLabel: "Contoh Struktur Paket",
    description:
      "Mengakomodasi prosesi adat pernikahan dengan tata pelaminan, busana, dan riasan yang selaras dengan tradisi keluarga.",
    facilities: [
      "Koordinasi prosesi adat & rangkaian acara",
      "Dekorasi pelaminan bernuansa tradisional",
      "Opsi integrasi MUA (@putriadhika) & Hantaran",
      "Penataan area tamu dan VIP keluarga",
    ],
    decorScope: "Pelaminan adat, ornamen klasik, dan penataan panggung utama.",
    priceNote: "Harga menyesuaikan adat, lokasi, dan kebutuhan dekorasi.",
  },
  {
    id: "elegant-wedding",
    name: "Elegant Wedding",
    tierLabel: "Contoh Struktur Paket",
    description:
      "Konsep pernikahan modern-elegan dengan sentuhan warna netral, champagne gold, serta penataan pencahayaan yang berkelas.",
    facilities: [
      "Pendampingan persiapan & rundown hari H",
      "Dekorasi pelaminan & lorong masuk (entrance)",
      "Meja akad, photo corner, & area penerima tamu",
      "Koordinasi vendor pendukung acara",
    ],
    decorScope: "Konsep modern-elegan dengan aksen champagne & floral arrangement.",
    priceNote: "Harga & penyesuaian konsep dibahas langsung dengan admin.",
  },
  {
    id: "full-wedding-package",
    name: "Full Wedding Package",
    tierLabel: "Contoh Struktur Paket",
    description:
      "Solusi menyeluruh yang memadukan Wedding Organizer, Wedding Decoration, layanan MUA, serta penataan hantaran dalam satu koordinasi.",
    facilities: [
      "Full Wedding Organizer dari persiapan hingga selesai",
      "Dekorasi lengkap akad & resepsi",
      "Integrasi layanan Make Up Artist (@putriadhika)",
      "Integrasi paket Hantaran (@platinum.hantaran)",
    ],
    decorScope: "Dekorasi penuh area utama, entrance, galeri foto, dan meja tamu.",
    priceNote: "Estimasi anggaran dikonsultasikan sesuai kapasitas tamu & venue.",
  },
  {
    id: "custom-wedding-package",
    name: "Custom Wedding Package",
    tierLabel: "Fleksibel Sesuai Kebutuhan",
    description:
      "Paket yang disusun khusus mengikuti konsep acara, jumlah tamu, pilihan layanan (hanya dekorasi, MUA, WO, atau gabungan), dan anggaran Anda.",
    facilities: [
      "Bebas pilih kombinasi layanan yang dibutuhkan",
      "Penyesuaian tema untuk indoor maupun outdoor",
      "Opsi tambahan untuk lamaran atau acara keluarga",
      "Konsultasi langsung dengan tim Platinum World",
    ],
    decorScope: "Sepenuhnya menyesuaikan brief dan referensi konsep dari klien.",
    priceNote: "Konsultasikan konsep & estimasi anggaran via WhatsApp.",
  },
];
