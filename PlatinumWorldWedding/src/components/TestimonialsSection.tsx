import { ExternalLink, Instagram } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

export function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      className="bg-[#080808] py-14 sm:py-16 text-white border-t border-[#242424]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-xl border border-[#D4AF37]/30 bg-[#111111] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Testimoni &amp; Dokumentasi Klien
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#C9C3B8]">
              Area ini disiapkan khusus untuk menampilkan ulasan asli dan dokumentasi
              pengantin yang telah menggunakan layanan Platinum World Wedding setelah
              mendapat persetujuan klien. Sementara itu, aktivitas dan hasil pekerjaan
              terbaru dapat dilihat langsung di Instagram resmi kami.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.instagrams.wedding.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#080808] transition-colors hover:bg-[#E8D5A3]"
          >
            <Instagram className="h-4 w-4" />
            <span>Lihat @platinum.world.wedding</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
