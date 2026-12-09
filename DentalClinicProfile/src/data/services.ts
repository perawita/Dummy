export interface DentalService {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  purpose: string;
  consultationInfo: string;
  highlights: string[];
  image: string;
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "konsultasi-gigi",
    title: "Pemeriksaan & Konsultasi",
    category: "Pemeriksaan Umum",
    shortDesc: "Cek kondisi gigi menyeluruh sebelum menentukan langkah perawatan.",
    purpose: "Membantu pasien memahami kondisi kesehatan gigi saat ini.",
    consultationInfo: "Disarankan untuk pasien baru atau kontrol rutin tiap 6 bulan.",
    highlights: [
      "Evaluasi kondisi gigi, gusi, dan rongga mulut",
      "Penjelasan rencana perawatan secara transparan",
      "Diskusi opsi penanganan bersama dokter",
    ],
    image: "/images/service-checkup.jpg",
  },
  {
    id: "scaling-karang-gigi",
    title: "Pembersihan Karang Gigi",
    category: "Pencegahan",
    shortDesc: "Scaling plak dan karang gigi untuk gusi sehat dan napas segar.",
    purpose: "Mengurangi risiko radang gusi akibat penumpukan karang.",
    consultationInfo: "Durasi tindakan menyesuaikan kondisi karang gigi pasien.",
    highlights: [
      "Pembersihan karang pada sela dan permukaan gigi",
      "Membantu mengurangi bau mulut",
      "Edukasi perawatan gigi harian",
    ],
    image: "/images/service-scaling.jpg",
  },
  {
    id: "perawatan-gigi-berlubang",
    title: "Perawatan Gigi Berlubang",
    category: "Konservasi Gigi",
    shortDesc: "Penambalan estetis maupun evaluasi saluran akar sesuai kondisi.",
    purpose: "Memulihkan fungsi kunyah dan mencegah kerusakan lebih dalam.",
    consultationInfo: "Dokter memeriksa kedalaman karies sebelum penambalan.",
    highlights: [
      "Pemeriksaan jaringan gigi yang berlubang",
      "Tambalan sewarna gigi alami",
      "Konsultasi lanjutan bila perlu perawatan saluran akar",
    ],
    image: "/images/service-filling.jpg",
  },
  {
    id: "perawatan-estetika-gigi",
    title: "Perawatan Estetika Gigi",
    category: "Estetika",
    shortDesc: "Solusi senyum lebih cerah dan rapi dengan tetap menjaga kesehatan gigi.",
    purpose: "Meningkatkan kepercayaan diri lewat perawatan estetika terukur.",
    consultationInfo: "Ketersediaan tindakan dikonfirmasikan saat konsultasi.",
    highlights: [
      "Diskusi target tampilan senyum bersama dokter",
      "Evaluasi kondisi enamel sebelum tindakan",
      "Rekomendasi perawatan yang aman",
    ],
    image: "/images/service-aesthetic.jpg",
  },
  {
    id: "perawatan-ortodonti",
    title: "Perawatan Ortodonti (Behel)",
    category: "Ortodonti",
    shortDesc: "Merapikan susunan gigi dan menyelaraskan gigitan secara bertahap.",
    purpose: "Mendukung fungsi pengunyahan serta kerapian susunan gigi.",
    consultationInfo: "Memerlukan pemeriksaan awal struktur rahang & jadwal kontrol.",
    highlights: [
      "Evaluasi susunan gigi dan rahang",
      "Penjelasan pilihan jenis perawatan behel",
      "Kontrol berkala terpantau dokter",
    ],
    image: "/images/service-ortho.jpg",
  },
  {
    id: "perawatan-gigi-anak",
    title: "Perawatan Gigi Anak",
    category: "Pedodonti",
    shortDesc: "Pendekatan ramah agar anak nyaman saat periksa ke dokter gigi.",
    purpose: "Menjaga pertumbuhan gigi anak dan membangun kebiasaan sehat.",
    consultationInfo: "Orang tua dapat menginformasikan usia anak saat reservasi.",
    highlights: [
      "Komunikasi lembut agar anak tidak cemas",
      "Pantau tumbuh kembang gigi susu & tetap",
      "Edukasi sikat gigi untuk anak dan orang tua",
    ],
    image: "/images/service-kids.jpg",
  },
];
