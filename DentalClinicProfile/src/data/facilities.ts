export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  detailPoints: string[];
  image: string;
  isPlaceholder: boolean;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: "ruang-perawatan",
    title: "Ruang Perawatan & Dental Unit",
    category: "Area Tindakan",
    description:
      "Ruang pemeriksaan yang dirancang tenang dan rapi untuk mendukung kenyamanan pasien selama konsultasi maupun tindakan.",
    detailPoints: [
      "Tata ruang privat untuk menjaga kenyamanan dan ketenangan pasien",
      "Pencahayaan serta sirkulasi udara yang terjaga selama tindakan",
      "Penataan peralatan medis yang rapi untuk mendukung efisiensi dokter",
    ],
    image: "/images/facility-exam.svg",
    isPlaceholder: true,
  },
  {
    id: "sterilisasi-peralatan",
    title: "Standar Kebersihan & Peralatan Klinik",
    category: "Higienitas",
    description:
      "Pengelolaan instrumen dan area tindakan mengutamakan kebersihan serta kerapian sebelum dan sesudah pelayanan.",
    detailPoints: [
      "Prosedur kebersihan dan sterilisasi instrumen sebelum digunakan",
      "Pembersihan permukaan area kerja secara berkala antar pasien",
      "Penggunaan perlengkapan sekali pakai untuk menjaga higienitas",
    ],
    image: "/images/facility-tools.svg",
    isPlaceholder: true,
  },
  {
    id: "ruang-tunggu",
    title: "Area Resepsionis & Ruang Tunggu",
    category: "Kenyamanan Pasien",
    description:
      "Area penyambutan pasien sebelum jadwal konsultasi dimulai dengan suasana yang bersih dan ramah keluarga.",
    detailPoints: [
      "Tempat duduk nyaman bagi pasien maupun pendamping keluarga",
      "Alur registrasi ringkas setelah konfirmasi jadwal melalui WhatsApp",
      "Suasana ruang tunggu yang tenang, bersih, dan tertata rapi",
    ],
    image: "/images/facility-waiting.svg",
    isPlaceholder: true,
  },
];
