export interface WeddingService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  scopePoints: string[];
  note?: string;
}

export const WEDDING_SERVICES: WeddingService[] = [
  {
    id: "wedding-organizer",
    title: "Wedding Organizer",
    subtitle: "Pendampingan & Koordinasi Hari H",
    description:
      "Pendampingan persiapan pernikahan, penyusunan rundown, serta koordinasi vendor dan kelancaran rangkaian acara dari akad hingga resepsi.",
    scopePoints: [
      "Pendampingan persiapan dan timeline acara pernikahan",
      "Koordinasi kebutuhan vendor, keluarga, dan panitia",
      "Pengaturan jalannya acara agar tertib dan tepat waktu",
    ],
  },
  {
    id: "wedding-decoration",
    title: "Wedding Decoration",
    subtitle: "Pelaminan, Akad & Resepsi",
    description:
      "Penataan dekorasi utama pernikahan mulai dari area akad, pelaminan, meja penerima tamu, hingga sentuhan pencahayaan yang elegan.",
    scopePoints: [
      "Dekorasi pelaminan sesuai tema acara",
      "Dekorasi area akad nikah & meja penerima tamu",
      "Penataan dekorasi resepsi yang proporsional dengan venue",
    ],
  },
  {
    id: "all-event-decoration",
    title: "All Event Decoration",
    subtitle: "Lamaran, Ulang Tahun & Acara Khusus",
    description:
      "Layanan dekorasi fleksibel untuk momen lamaran (engagement), ulang tahun, syukuran keluarga, hingga acara khusus lainnya.",
    scopePoints: [
      "Dekorasi engagement / lamaran & tunangan",
      "Dekorasi ulang tahun & acara keluarga",
      "Penyesuaian konsep untuk acara khusus lainnya",
    ],
    note: "Jenis dekorasi acara khusus dikonfirmasi bersama tim sesuai kebutuhan lokasi.",
  },
  {
    id: "make-up-artist",
    title: "Make Up Artist (MUA)",
    subtitle: "Putri Adhika (@putriadhika)",
    description:
      "Layanan tata rias pengantin, lamaran, dan acara spesial dengan pilihan gaya riasan yang menonjolkan karakter natural maupun glamor.",
    scopePoints: [
      "Pilihan gaya makeup akad, resepsi, dan engagement",
      "Keterangan sertifikasi: Certified MUA BNSP & Precious Makeup Academy",
      "Konsultasi kesesuaian busana, hijab/hairdo, dan tema acara",
    ],
    note: "Detail sertifikasi dan bukti pendukung siap dilengkapi sesuai konfirmasi resmi pemilik usaha.",
  },
  {
    id: "hantaran",
    title: "Hantaran & Seserahan",
    subtitle: "Platinum Hantaran (@platinum.hantaran)",
    description:
      "Penataan box hantaran dan seserahan pernikahan dengan desain rapi, serasi dengan palet acara, dan siap melengkapi momen lamaran maupun akad.",
    scopePoints: [
      "Pilihan konsep & palet warna kotak hantaran",
      "Penataan isi seserahan yang estetis dan aman",
      "Terintegrasi dengan tema dekorasi lamaran atau pernikahan",
    ],
  },
];
