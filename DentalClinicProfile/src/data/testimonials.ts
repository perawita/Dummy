export interface TestimonialItem {
  id: string;
  author: string;
  meta: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-haroun",
    author: "haroun",
    meta: "Local Guide • Ulasan Google Maps",
    quote:
      "Terimakasih dokter kaleb untuk perawatan geraham dan gigi depan.. sudah tidak goyang lagi.. dikasih tau pula ada gigi yg sebenernya bermasalah tp selama ini ga dirasakan.. dikasi solusi pula .. new life klinik rekomen untuk perawatan kesehatan gigi.",
  },
  {
    id: "review-eyza",
    author: "Pasien Google Maps (Eyza)",
    meta: "Ulasan Google Maps",
    quote:
      "Pengalaman pertama tambal gigi disini, tambal 4 gigi.. hasil tambalan nya bagus dan rapi, dokter gigi nya ramah dan baik sekali, asisten nya jg ramah, untuk harga terjangkau. Bakal balik kesini dan jadi langganan. Makasih banyak dokter, sekarang Eyza punya senyum gigi pepsodent.",
  },
  {
    id: "review-jeceline",
    author: "Jeceline Nayshiwa",
    meta: "Ulasan Google Maps",
    quote:
      "Pelayanannya oke bangett, dokternya ramah sekalii! Scaling gak sakit sama sekali, bersih banget dan tempat nya sangat nyamann!",
  },
  {
    id: "review-vivie",
    author: "vivie ana",
    meta: "Ulasan Google Maps",
    quote:
      "Dokternya ramahh pas konsul, komunikatif, free konsultasii. Makasih drg. Kaleb dan team, sukses slalu yahhh.",
  },
];
