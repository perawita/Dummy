import { Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { TRAVEL_BUSINESS } from "../data/travel";

export function Footer() {
  const year = new Date().getFullYear();
  const quickWaUrl = `https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Halo Star Express Tours & Travel, saya ingin bertanya mengenai layanan perjalanan. Terima kasih."
  )}`;

  return (
    <footer className="bg-[#0B1F33] text-white border-t border-white/10 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5 text-left">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#BDCEE0]">
              Agen tiket pesawat, pengurusan visa, sewa bus pariwisata, dan paket
              perjalanan di Kota Manado, Sulawesi Utara.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#E59500] px-3.5 py-2 text-xs font-bold text-[#0F2942] transition-colors hover:bg-[#f2a81d]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Admin</span>
              </a>
              <a
                href={TRAVEL_BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3 w-3 text-[#F5B942]" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 text-left">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5B942]">
              Navigasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#BDCEE0] md:grid-cols-1 lg:grid-cols-2">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-white transition-colors">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-white transition-colors">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#armada-tour" className="hover:text-white transition-colors">
                  Bus &amp; Tour
                </a>
              </li>
              <li>
                <a href="#visa" className="hover:text-white transition-colors">
                  Visa
                </a>
              </li>
              <li>
                <a href="#pemesanan" className="hover:text-white transition-colors">
                  Pemesanan
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 text-left">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#F5B942]">
              Informasi Kantor
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#BDCEE0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B942]" />
                <span className="leading-relaxed">{TRAVEL_BUSINESS.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#F5B942]" />
                <span>{TRAVEL_BUSINESS.hoursSummary}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5B942]" />
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#F5B942] transition-colors"
                >
                  {TRAVEL_BUSINESS.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#8FA8C2] sm:flex-row sm:items-center sm:justify-between lg:pr-44">
          <p>© {year} {TRAVEL_BUSINESS.name}. Seluruh hak cipta dilindungi.</p>
          <p>Kota Manado, Sulawesi Utara</p>
        </div>
      </div>
    </footer>
  );
}
