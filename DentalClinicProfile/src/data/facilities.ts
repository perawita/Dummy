export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  detailPoints: string[];
  image: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: "ruang-perawatan",
    title: "Ruang Perawatan Modern",
    category: "Area Tindakan",
    description: "Ruang pemeriksaan privat, bersih, dan tenang untuk kenyamanan pasien.",
    detailPoints: [
      "Tata ruang privat untuk kenyamanan dan ketenangan pasien",
      "Pencahayaan serta sirkulasi udara terjaga",
      "Peralatan medis tertata rapi",
    ],
    image: "/images/facility-treatment.jpg",
  },
  {
    id: "sterilisasi-peralatan",
    title: "Standar Sterilisasi",
    category: "Higienitas",
    description: "Kebersihan instrumen dan area kerja selalu dijaga sebelum setiap tindakan.",
    detailPoints: [
      "Prosedur kebersihan & sterilisasi instrumen medis",
      "Pembersihan area kerja berkala antar pasien",
      "Perlengkapan sekali pakai untuk higienitas",
    ],
    image: "/images/facility-sterile.jpg",
  },
  {
    id: "ruang-tunggu",
    title: "Ruang Tunggu Nyaman",
    category: "Kenyamanan Pasien",
    description: "Area resepsionis bersih dan ramah keluarga sebelum jadwal konsultasi.",
    detailPoints: [
      "Tempat duduk nyaman untuk pasien & pendamping",
      "Alur registrasi cepat via konfirmasi WhatsApp",
      "Suasana ruang tunggu tenang dan rapi",
    ],
    image: "/images/facility-clinic.jpg",
  },
];
