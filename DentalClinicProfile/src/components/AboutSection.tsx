import { Instagram, ExternalLink } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-16 sm:py-20 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Tentang New Life Dental Clinic
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4F4D47]">
              New Life Dental Clinic adalah klinik perawatan kesehatan gigi di Kota
              Surakarta yang berkomitmen menghadirkan pengalaman konsultasi dan
              perawatan gigi yang nyaman, informatif, serta mudah dijangkau oleh pasien
              individu maupun keluarga.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#4F4D47]">
              Website ini dirancang sebagai pusat informasi resmi agar calon pasien
              dapat mengenal layanan perawatan, profil dokter praktik, fasilitas klinik,
              jam operasional, serta melakukan reservasi jadwal dengan lebih terarah
              sebelum berkunjung.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3]"
              >
                <Instagram className="h-4 w-4 text-[#9A7222]" />
                <span>Instagram Klinik</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#5E5B54]" />
              </a>

              <a
                href={CLINIC_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3]"
              >
                <span>Lihat di Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#5E5B54]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#E6E0D4] border-y border-[#E6E0D4]">
              {CLINIC_INFO.highlights.map((item, idx) => (
                <li
                  key={item.title}
                  className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="text-xs font-bold tracking-wider text-[#9A7222] sm:col-span-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-bold text-[#121417] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4F4D47] sm:col-span-7">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
