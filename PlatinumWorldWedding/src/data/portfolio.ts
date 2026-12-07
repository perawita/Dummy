export type PortfolioCategory =
  | "Semua"
  | "Wedding Decoration"
  | "Engagement"
  | "Traditional"
  | "Modern"
  | "Elegant"
  | "MUA & Hantaran";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "Semua">;
  eventType: string;
  concept: string;
  description: string;
  highlights: string[];
  instagramHandle: string;
  instagramUrl: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Semua",
  "Wedding Decoration",
  "Engagement",
  "Traditional",
  "Modern",
  "Elegant",
  "MUA & Hantaran",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "proj-grand-ivory-gold",
    title: "Konsep Pelaminan Ivory & Champagne Gold",
    category: "Wedding Decoration",
    eventType: "Resepsi Pernikahan",
    concept: "Klasik Elegan — Hitam, Ivory & Gold",
    description:
      "Contoh tata letak dekorasi resepsi dengan fokus pelaminan simetris, pencahayaan hangat, serta jalur masuk pengantin yang rapi.",
    highlights: [
      "Backdrop pelaminan beraksen champagne gold",
      "Area penerima tamu & lorong masuk serasi",
      "Siap diisi foto dokumentasi proyek asli @platinum.world.wedding",
    ],
    instagramHandle: "@platinum.world.wedding",
    instagramUrl: "https://www.instagram.com/platinum.world.wedding/",
  },
  {
    id: "proj-engagement-intimate",
    title: "Dekorasi Lamaran Intimate & Meja Seserahan",
    category: "Engagement",
    eventType: "Acara Lamaran / Tunangan",
    concept: "Warm Minimalist Floral",
    description:
      "Referensi penataan ruang lamaran keluarga dengan backdrop hangat, kursi keluarga, dan area khusus penempatan box hantaran.",
    highlights: [
      "Backdrop lamaran proporsional untuk rumah atau hall",
      "Penataan meja hantaran selaras dengan tema",
      "Dokumentasi resmi tersedia di Instagram @platinum.world.wedding",
    ],
    instagramHandle: "@platinum.world.wedding",
    instagramUrl: "https://www.instagram.com/platinum.world.wedding/",
  },
  {
    id: "proj-traditional-heritage",
    title: "Penataan Pelaminan Bernuansa Adat",
    category: "Traditional",
    eventType: "Pernikahan Adat",
    concept: "Heritage Gold & Classic Drapery",
    description:
      "Referensi konsep dekorasi pernikahan adat yang memadukan ornamen tradisional dengan tata cahaya modern agar tetap megah di kamera.",
    highlights: [
      "Detail ornamen adat berpadu sentuhan emas lembut",
      "Tata panggung luas untuk prosesi keluarga",
      "Koordinasi alur acara oleh tim Wedding Organizer",
    ],
    instagramHandle: "@platinum.world.wedding",
    instagramUrl: "https://www.instagram.com/platinum.world.wedding/",
  },
  {
    id: "proj-modern-clean",
    title: "Konsep Akad Nikah Modern Bersih",
    category: "Modern",
    eventType: "Akad Nikah & Syukuran",
    concept: "Clean White & Gold Accent",
    description:
      "Inspirasi ruang akad nikah yang tenang dan rapi dengan fokus meja akad, rangkaian bunga segar, dan komposisi kursi tamu.",
    highlights: [
      "Meja akad minimalis dengan detail floral",
      "Pencahayaan lembut untuk momen ijab kabul",
      "Cocok untuk konsep intimate maupun venue hotel",
    ],
    instagramHandle: "@platinum.world.wedding",
    instagramUrl: "https://www.instagram.com/platinum.world.wedding/",
  },
  {
    id: "proj-mua-bridal",
    title: "Bridal Makeup & Look Pengantin",
    category: "MUA & Hantaran",
    eventType: "Tata Rias Akad & Resepsi",
    concept: "Flawless & Glowing Bridal Look",
    description:
      "Portofolio layanan Make Up Artist oleh Putri Adhika (@putriadhika) untuk riasan akad, resepsi, maupun acara lamaran di Pekanbaru.",
    highlights: [
      "Gaya riasan menyesuaikan bentuk wajah & busana",
      "Certified MUA BNSP & Precious Makeup Academy (menunggu verifikasi)",
      "Lihat hasil karya terbaru di Instagram @putriadhika",
    ],
    instagramHandle: "@putriadhika",
    instagramUrl: "https://www.instagram.com/putriadhika/",
  },
  {
    id: "proj-hantaran-curated",
    title: "Kurasi Box Hantaran & Seserahan",
    category: "Elegant",
    eventType: "Hantaran Lamaran & Pernikahan",
    concept: "Acrylic & Champagne Ribbon",
    description:
      "Layanan penataan hantaran oleh @platinum.hantaran dengan komposisi rapi, aman dibawa, dan serasi dengan palet warna acara.",
    highlights: [
      "Pilihan box & ornamen menyesuaikan tema acara",
      "Penataan barang seserahan yang rapi dan presisi",
      "Referensi lengkap tersedia di @platinum.hantaran",
    ],
    instagramHandle: "@platinum.hantaran",
    instagramUrl: "https://www.instagram.com/platinum.hantaran/",
  },
];
