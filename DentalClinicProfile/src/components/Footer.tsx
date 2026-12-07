import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { CLINIC_INFO } from "../data/clinic";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0D10] text-white pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 text-left">
            <Logo variant="light" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C8C2B6]">
              Pusat informasi digital dan reservasi konsultasi untuk{" "}
              {CLINIC_INFO.name} di Kota Surakarta. Dirancang untuk membantu calon
              pasien memahami layanan, profil dokter, serta jadwal kunjungan.
            </p>
          </div>

          <div className="md:col-span-3 text-left">
            <h3 className="text-sm font-bold text-white">Navigasi Halaman</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#C8C2B6]">
              <li>
                <a href="#beranda" className="hover:text-[#D4AF5A] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-[#D4AF5A] transition-colors">
                  Tentang Klinik
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF5A] transition-colors">
                  Layanan Perawatan
                </a>
              </li>
              <li>
                <a href="#dokter" className="hover:text-[#D4AF5A] transition-colors">
                  Profil Dokter
                </a>
              </li>
              <li>
                <a href="#fasilitas" className="hover:text-[#D4AF5A] transition-colors">
                  Fasilitas Klinik
                </a>
              </li>
              <li>
                <a href="#reservasi" className="hover:text-[#D4AF5A] transition-colors">
                  Reservasi Konsultasi
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 text-left">
            <h3 className="text-sm font-bold text-white">Informasi Kontak</h3>
            <ul className="mt-3 space-y-3 text-sm text-[#C8C2B6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF5A]" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF5A]" />
                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF5A] transition-colors"
                >
                  {CLINIC_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF5A]" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#D4AF5A] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#D4AF5A]" />
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF5A] transition-colors"
                >
                  {CLINIC_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#8E8779] sm:flex-row sm:items-center sm:justify-between lg:pr-44">
          <p>© {year} {CLINIC_INFO.name}. Seluruh hak cipta dilindungi.</p>
          <p>Company Profile &amp; Reservasi Klinik Gigi — Surakarta</p>
        </div>
      </div>
    </footer>
  );
}
