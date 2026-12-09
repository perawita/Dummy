import { Clock, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { CLINIC_INFO } from "../data/clinic";

const FOOTER_NAV = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang Klinik" },
  { href: "#layanan", label: "Layanan" },
  { href: "#hasil", label: "Dokumentasi" },
  { href: "#dokter", label: "Dokter Praktik" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#ulasan", label: "Ulasan Pasien" },
  { href: "#reservasi", label: "Reservasi" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0D10] text-white pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4 text-left">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C8C2B6]">
              Klinik gigi di Kota Surakarta dengan layanan pemeriksaan,
              pencegahan, estetika, dan perawatan gigi keluarga yang komunikatif.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#E8D5A3]">
              <Clock className="h-3.5 w-3.5 text-[#D4AF5A]" aria-hidden="true" />
              <span>Buka Setiap Hari · 09.00 – 21.00 WIB</span>
            </div>
          </div>

          <div className="md:col-span-4 text-left">
            <h3 className="text-sm font-bold text-white">Navigasi Halaman</h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#C8C2B6]">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#D4AF5A] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 text-left">
            <h3 className="text-sm font-bold text-white">Informasi Kontak</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#C8C2B6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF5A]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF5A]" aria-hidden="true" />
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
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF5A]" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="hover:text-[#D4AF5A] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-[#D4AF5A]" aria-hidden="true" />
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
          <p>Kratonan, Kec. Serengan, Kota Surakarta</p>
        </div>
      </div>
    </footer>
  );
}
