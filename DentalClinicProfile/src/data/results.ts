export type ResultCategory =
  | 'Semua'
  | 'Estetika & Whitening'
  | 'Tambal & Restorasi'
  | 'Gigi Tiruan & Implan'
  | 'Bedah Gigi Bungsu';

export interface TreatmentResultItem {
  id: string;
  title: string;
  category: Exclude<ResultCategory, 'Semua'>;
  serviceMatch: string;
  summary: string;
  image: string;
}

export const RESULT_CATEGORIES: ResultCategory[] = [
  'Semua',
  'Estetika & Whitening',
  'Tambal & Restorasi',
  'Gigi Tiruan & Implan',
  'Bedah Gigi Bungsu',
];

export const TREATMENT_RESULTS: TreatmentResultItem[] = [
  {
    id: 'whitening-3m-1m',
    title: 'Bleaching & Pencerahan Gigi',
    category: 'Estetika & Whitening',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Peningkatan kecerahan warna gigi dari shade 3M ke 1M dengan hasil tetap natural.',
    image: '/images/results/whitening.jpg',
  },
  {
    id: 'estetika-anterior',
    title: 'Restorasi Estetika Gigi Depan',
    category: 'Estetika & Whitening',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Perbaikan tampilan dan warna gigi depan agar senyum terlihat lebih bersih dan harmonis.',
    image: '/images/results/estetika-anterior.jpg',
  },
  {
    id: 'tambal-estetik-anterior',
    title: 'Penutupan Celah & Kontur Gigi',
    category: 'Estetika & Whitening',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Penyesuaian bentuk dan kerapatan gigi depan yang direncanakan sesuai kondisi pasien.',
    image: '/images/results/tambal-estetik.jpg',
  },
  {
    id: 'restorasi-gigi-depan',
    title: 'Penggantian Gigi Depan',
    category: 'Gigi Tiruan & Implan',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Mengembalikan fungsi dan estetika senyum akibat kehilangan satu gigi depan.',
    image: '/images/results/restorasi-depan.jpg',
  },
  {
    id: 'implan-gigi',
    title: 'Implan & Mahkota Gigi',
    category: 'Gigi Tiruan & Implan',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Penggantian gigi hilang dengan implan yang menyatu rapi dan nyaman saat mengunyah.',
    image: '/images/results/implan.jpg',
  },
  {
    id: 'bridge-gigi-palsu',
    title: 'Dental Bridge / Gigi Tiruan Cekat',
    category: 'Gigi Tiruan & Implan',
    serviceMatch: 'Perawatan Estetika Gigi',
    summary: 'Rehabilitasi beberapa gigi yang hilang untuk mengembalikan fungsi kunyah optimal.',
    image: '/images/results/bridge-gigi-palsu.jpg',
  },
  {
    id: 'tambal-servikal',
    title: 'Tambalan Leher Gigi (Servikal)',
    category: 'Tambal & Restorasi',
    serviceMatch: 'Perawatan Gigi Berlubang',
    summary: 'Menutup area leher gigi yang terkikis untuk mengurangi ngilu dan melindungi struktur gigi.',
    image: '/images/results/tambal-servikal.jpg',
  },
  {
    id: 'crown-geraham',
    title: 'Restorasi Crown Gigi Geraham',
    category: 'Tambal & Restorasi',
    serviceMatch: 'Perawatan Gigi Berlubang',
    summary: 'Mengembalikan bentuk anatomi dan kekuatan kunyah gigi geraham secara menyeluruh.',
    image: '/images/results/crown-geraham.jpg',
  },
  {
    id: 'odontektomi-bungsu',
    title: 'Odontektomi / Operasi Gigi Bungsu',
    category: 'Bedah Gigi Bungsu',
    serviceMatch: 'Pemeriksaan & Konsultasi',
    summary: 'Penanganan gigi bungsu impaksi dengan prosedur terencana dan diagnosa detail.',
    image: '/images/results/odontektomi.jpg',
  },
];
