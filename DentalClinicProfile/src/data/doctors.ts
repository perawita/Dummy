export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  expertise: string;
  scheduleNote: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "drg-kaleb",
    name: "drg. Kaleb",
    role: "Dokter Gigi Praktik",
    expertise: "Konsultasi Umum, Scaling, Tambal & Konservasi Gigi",
    scheduleNote: "09.00 – 21.00 WIB (Konfirmasi via WhatsApp)",
  },
  {
    id: "tim-dokter-klinik",
    name: "Tim Dokter Gigi New Life",
    role: "Dokter Praktik Klinik",
    expertise: "Pemeriksaan Gigi, Pencegahan & Perawatan Keluarga",
    scheduleNote: "Sesuai jadwal praktik resmi klinik",
  },
];
