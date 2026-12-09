export const TRAVEL_BUSINESS = {
  name: "Star Express Tours & Travel",
  shortName: "Star Express",
  tagline: "Tours & Travel • Manado",
  whatsappDisplay: "+62 853-9593-2888",
  whatsappNumber: "6285395932888",
  address:
    "Jalan Martadinata No.18 Dendengan Luar Tikala, Dendengan Luar, Kec. Paal Dua, Kota Manado, Sulawesi Utara, Indonesia",
  shortAddress: "Jl. Martadinata No.18, Dendengan Luar, Manado",
  facebookUrl: "https://www.facebook.com/starexpressmanado?mibextid=ZbWKwL",
  facebookLabel: "Star Express Manado",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Star+Express+Tours+Travel+Jalan+Martadinata+No.18+Dendengan+Luar+Manado",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Jalan+Martadinata+No.18+Dendengan+Luar+Tikala+Paal+Dua+Kota+Manado+Sulawesi+Utara&output=embed",
  hoursSummary: "Kamis – Selasa: 08.00 – 21.00 WITA",
  highlights: [
    {
      title: "Tiket Pesawat Domestik & Internasional",
      description: "Cek jadwal, rute transit, dan pemesanan cepat.",
    },
    {
      title: "Pendampingan Visa Perjalanan",
      description: "Bantu cek syarat dokumen hingga siap berangkat.",
    },
    {
      title: "Sewa Bus Pariwisata Manado",
      description: "Armada grup untuk keluarga, kantor, & acara gereja.",
    },
    {
      title: "Paket Tour & Konsultasi WhatsApp",
      description: "Rute fleksibel dengan respon cepat admin.",
    },
  ],
};

export interface TravelService {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  details: string[];
  bookingHint: string;
}

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: "tiket-pesawat",
    title: "Tiket Pesawat",
    category: "Domestik & Internasional",
    shortDesc: "Pemesanan tiket sekali jalan atau PP dari & ke Manado.",
    details: [
      "Pemesanan tiket sekali jalan maupun pulang-pergi (PP)",
      "Pendampingan jadwal penerbangan perorangan & rombongan",
      "Informasi perubahan jadwal atau kebutuhan bagasi",
    ],
    bookingHint: "Sertakan kota asal, tujuan, tanggal, dan jumlah penumpang.",
  },
  {
    id: "pengurusan-visa",
    title: "Pengurusan Visa",
    category: "Dokumen Perjalanan",
    shortDesc: "Konsultasi syarat dan pendampingan aplikasi visa luar negeri.",
    details: [
      "Pengecekan daftar dokumen persyaratan sesuai negara tujuan",
      "Pendampingan pengisian data dan penjadwalan aplikasi",
      "Koordinasi status berkas hingga dokumen siap diambil",
    ],
    bookingHint: "Informasikan negara tujuan dan rencana tanggal keberangkatan.",
  },
  {
    id: "bus-pariwisata",
    title: "Sewa Bus Pariwisata",
    category: "Transportasi Grup",
    shortDesc: "Armada bus pariwisata untuk wisata & acara rombongan Sulut.",
    details: [
      "Pilihan sewa harian maupun paket multi-hari sesuai rute",
      "Cocok untuk rombongan Manado, Minahasa, Tomohon, & Bitung",
      "Kapasitas unit dikonfirmasi langsung oleh admin",
    ],
    bookingHint: "Sebutkan jumlah peserta, rute tujuan, dan durasi sewa.",
  },
  {
    id: "paket-tour",
    title: "Paket Tour",
    category: "Domestik & Mancanegara",
    shortDesc: "Itinerary wisata keluarga, grup kantor, hingga tour luar negeri.",
    details: [
      "Pilihan tour Sulawesi Utara (Manado, Tomohon, Bunaken)",
      "Opsi tour mancanegara terintegrasi tiket & visa",
      "Penyesuaian itinerary, transportasi, dan akomodasi",
    ],
    bookingHint: "Diskusikan destinasi dan jumlah peserta bersama admin.",
  },
];

export type FleetTourCategory = "Semua" | "Bus Pariwisata" | "Tour Domestik" | "Tour Mancanegara";

export interface FleetTourItem {
  id: string;
  title: string;
  category: Exclude<FleetTourCategory, "Semua">;
  meta: string;
  image: string;
}

export const FLEET_TOUR_CATEGORIES: FleetTourCategory[] = [
  "Semua",
  "Bus Pariwisata",
  "Tour Domestik",
  "Tour Mancanegara",
];

export const FLEET_TOUR_ITEMS: FleetTourItem[] = [
  {
    id: "bus-medium",
    title: "Bus Pariwisata Medium",
    category: "Bus Pariwisata",
    meta: "Manado & Sulut • Rombongan Keluarga / Kantor",
    image: "/images/bus-medium.jpg",
  },
  {
    id: "bus-big",
    title: "Big Bus Pariwisata",
    category: "Bus Pariwisata",
    meta: "Kapasitas Besar • Acara Gereja & Study Tour",
    image: "/images/bus-big.jpg",
  },
  {
    id: "tour-minahasa",
    title: "Tour Minahasa & Tomohon",
    category: "Tour Domestik",
    meta: "Wisata Alam & Kuliner • Sulawesi Utara",
    image: "/images/tour-minahasa.jpg",
  },
  {
    id: "tour-bunaken",
    title: "Wisata Bahari Bunaken & Kota",
    category: "Tour Domestik",
    meta: "Paket Keluarga & Grup • Manado",
    image: "/images/tour-bunaken.jpg",
  },
  {
    id: "tour-asia",
    title: "Paket Tour Asia & Mancanegara",
    category: "Tour Mancanegara",
    meta: "Termasuk Tiket Pesawat & Pendampingan Visa",
    image: "/images/tour-asia.jpg",
  },
];

export const VISA_STEPS = [
  {
    step: "01",
    title: "Konsultasi Tujuan",
    desc: "Sampaikan negara tujuan & tanggal berangkat via WhatsApp.",
  },
  {
    step: "02",
    title: "Cek Persyaratan",
    desc: "Tim menyiapkan daftar dokumen sesuai aturan negara tujuan.",
  },
  {
    step: "03",
    title: "Verifikasi Berkas",
    desc: "Kelengkapan dokumen diperiksa sebelum proses pengajuan.",
  },
  {
    step: "04",
    title: "Dokumen Siap",
    desc: "Admin mengabari status hingga visa selesai dan siap diambil.",
  },
];
