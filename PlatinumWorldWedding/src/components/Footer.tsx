import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { BUSINESS_INFO } from "../data/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] text-white border-t border-[#242424] pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 text-left">
            <Logo variant="dark" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8B2A6]">
              Wedding Organizer, dekorasi pernikahan &amp; berbagai acara, Make Up
              Artist, serta layanan hantaran terpadu di Kota Pekanbaru, Riau.
            </p>
          </div>

          <div className="md:col-span-3 text-left">
            <h3 className="text-sm font-bold text-white">Navigasi</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#B8B2A6]">
              <li>
                <a href="#beranda" className="hover:text-[#D4AF37] transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-[#D4AF37] transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-[#D4AF37] transition-colors">
                  Paket Wedding
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-[#D4AF37] transition-colors">
                  Portofolio
                </a>
              </li>
              <li>
                <a href="#konsultasi" className="hover:text-[#D4AF37] transition-colors">
                  Konsultasi &amp; Kontak
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 text-left">
            <h3 className="text-sm font-bold text-white">Kontak Studio</h3>
            <ul className="mt-3 space-y-3 text-sm text-[#B8B2A6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {BUSINESS_INFO.whatsappDisplay} ({BUSINESS_INFO.contactPerson})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  {Object.values(BUSINESS_INFO.instagrams).map((ig) => (
                    <a
                      key={ig.handle}
                      href={ig.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D4AF37] transition-colors"
                    >
                      {ig.handle}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#242424] pt-6 text-xs text-[#787267] sm:flex-row sm:items-center sm:justify-between lg:pr-44">
          <p>© {year} {BUSINESS_INFO.name}. Seluruh hak cipta dilindungi.</p>
          <p>Wedding Organizer &amp; Event Decoration — Pekanbaru</p>
        </div>
      </div>
    </footer>
  );
}
