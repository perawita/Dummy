export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  expertise: string;
  qualificationNote: string;
  scheduleNote: string;
  experienceNote: string;
  image: string;
  isPlaceholder: boolean;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "drg-kaleb",
    name: "drg. Kaleb",
    role: "Dokter Gigi Praktik — New Life Dental Clinic",
    expertise: "Konsultasi Umum, Perawatan Gigi & Konservasi",
    qualificationNote:
      "Gelar lengkap, nomor STR/SIP, dan riwayat pendidikan akan ditampilkan setelah konfirmasi resmi dari pihak klinik.",
    scheduleNote: "Jadwal praktik tersedia berdasarkan konfirmasi admin klinik.",
    experienceNote: "Melayani konsultasi dan perawatan pasien di New Life Dental Clinic Surakarta.",
    image: "/images/doctor-placeholder.svg",
    isPlaceholder: false,
  },
  {
    id: "tim-dokter-klinik",
    name: "Tim Dokter Gigi New Life",
    role: "Slot Profil Dokter Tambahan (Data Placeholder)",
    expertise: "Pemeriksaan Gigi, Pencegahan & Perawatan Keluarga",
    qualificationNote:
      "Disiapkan untuk menampilkan nama lengkap, foto asli, kualifikasi pendidikan, serta bidang keahlian dokter klinik lainnya.",
    scheduleNote: "Menyesuaikan jadwal praktik resmi yang dikonfirmasi pihak klinik.",
    experienceNote: "Dapat diperbarui sesuai susunan dokter aktif di New Life Dental Clinic.",
    image: "/images/doctor-placeholder.svg",
    isPlaceholder: true,
  },
];
