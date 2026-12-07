export interface DentalService {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  purpose: string;
  consultationInfo: string;
  highlights: string[];
  image: string;
  isExampleCategory: boolean;
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "konsultasi-gigi",
    title: "Pemeriksaan & Konsultasi Gigi",
    category: "Pemeriksaan Umum",
    shortDesc:
      "Pemeriksaan kondisi gigi dan rongga mulut secara menyeluruh sebelum menentukan langkah perawatan.",
    purpose:
      "Membantu pasien memahami kondisi kesehatan gigi saat ini serta mendiskusikan opsi penanganan yang paling sesuai.",
    consultationInfo:
      "Disarankan bagi pasien baru atau pemeriksaan berkala setiap 6 bulan sekali. Konfirmasikan keluhan utama Anda saat reservasi.",
    highlights: [
      "Evaluasi kondisi gigi, gusi, dan rongga mulut",
      "Penjelasan rencana perawatan secara transparan",
      "Konsultasi kebutuhan perawatan lanjutan bersama dokter",
    ],
    image: "/images/clinic-care.svg",
    isExampleCategory: true,
  },
  {
    id: "scaling-karang-gigi",
    title: "Pembersihan Karang Gigi (Scaling)",
    category: "Pencegahan",
    shortDesc:
      "Tindakan pembersihan plak dan karang gigi yang menumpuk untuk menjaga kesehatan gusi dan kesegaran napas.",
    purpose:
      "Mengurangi risiko peradangan gusi serta menjaga kebersihan permukaan gigi dari penumpukan karang.",
    consultationInfo:
      "Durasi tindakan bergantung pada kondisi karang gigi masing-masing pasien dan akan dijelaskan saat pemeriksaan.",
    highlights: [
      "Pembersihan karang pada area supragingiva dan sela gigi",
      "Membantu mengurangi bau mulut akibat penumpukan plak",
      "Edukasi cara menyikat gigi dan perawatan harian",
    ],
    image: "/images/facility-exam.svg",
    isExampleCategory: true,
  },
  {
    id: "perawatan-gigi-berlubang",
    title: "Perawatan Gigi Berlubang",
    category: "Konservasi Gigi",
    shortDesc:
      "Penanganan karies atau gigi berlubang melalui penambalan maupun evaluasi perawatan saluran akar sesuai kondisi.",
    purpose:
      "Memulihkan fungsi kunyah dan mencegah kerusakan struktur gigi berkembang lebih dalam.",
    consultationInfo:
      "Dokter akan memeriksa kedalaman lubang gigi terlebih dahulu untuk menentukan jenis tambalan atau perawatan yang diperlukan.",
    highlights: [
      "Pemeriksaan kondisi jaringan gigi yang mengalami karies",
      "Penambalan estetis menyesuaikan warna alami gigi",
      "Konsultasi lanjutan bila diperlukan perawatan saluran akar",
    ],
    image: "/images/facility-tools.svg",
    isExampleCategory: true,
  },
  {
    id: "perawatan-estetika-gigi",
    title: "Perawatan Estetika Gigi",
    category: "Estetika",
    shortDesc:
      "Layanan yang berfokus pada tampilan senyum yang lebih cerah, rapi, dan proporsional sesuai kebutuhan pasien.",
    purpose:
      "Membantu meningkatkan kepercayaan diri dengan perawatan estetika yang tetap memperhatikan kesehatan struktur gigi.",
    consultationInfo:
      "Ketersediaan prosedur estetika seperti pemutihan gigi atau veneer dapat dikonfirmasikan terlebih dahulu ke admin klinik.",
    highlights: [
      "Diskusi target tampilan senyum bersama dokter",
      "Penilaian kondisi enamel sebelum tindakan estetika",
      "Rekomendasi perawatan yang aman dan terukur",
    ],
    image: "/images/clinic-care.svg",
    isExampleCategory: true,
  },
  {
    id: "perawatan-ortodonti",
    title: "Perawatan Ortodonti (Behel)",
    category: "Ortodonti",
    shortDesc:
      "Perawatan untuk membantu merapikan susunan gigi dan menyelaraskan gigitan secara bertahap.",
    purpose:
      "Mendukung fungsi pengunyahan yang lebih baik sekaligus memperbaiki kerapian susunan gigi.",
    consultationInfo:
      "Memerlukan pemeriksaan awal untuk menilai struktur rahang, susunan gigi, serta estimasi durasi kontrol rutin.",
    highlights: [
      "Evaluasi susunan gigi dan oklusi rahang",
      "Penjelasan pilihan jenis perawatan ortodonti",
      "Jadwal kontrol berkala yang terpantau dokter",
    ],
    image: "/images/facility-exam.svg",
    isExampleCategory: true,
  },
  {
    id: "perawatan-gigi-anak",
    title: "Perawatan Gigi Anak",
    category: "Pedodonti",
    shortDesc:
      "Pendekatan pemeriksaan dan perawatan gigi yang ramah untuk membantu anak merasa nyaman saat berkunjung ke dokter gigi.",
    purpose:
      "Menjaga pertumbuhan gigi anak tetap sehat serta membangun kebiasaan merawat gigi sejak dini.",
    consultationInfo:
      "Orang tua dapat menginformasikan usia anak dan pengalaman kunjungan sebelumnya saat melakukan reservasi.",
    highlights: [
      "Komunikasi lembut agar anak tidak merasa cemas",
      "Pemantauan pertumbuhan gigi susu dan gigi tetap",
      "Edukasi perawatan gigi harian bagi anak dan orang tua",
    ],
    image: "/images/facility-waiting.svg",
    isExampleCategory: true,
  },
];
