import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { CLINIC_INFO } from "../data/clinic";

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "layanan", label: "Layanan" },
  { id: "hasil", label: "Hasil" },
  { id: "dokter", label: "Dokter" },
  { id: "fasilitas", label: "Fasilitas" },
  { id: "ulasan", label: "Ulasan" },
  { id: "kontak", label: "Kontak" },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 120) return true;
        if (prev && y < 40) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCompact = isScrolled && !isHovered;

  const quickWaUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo New Life Dental Clinic, saya ingin berkonsultasi dan menanyakan jadwal reservasi. Terima kasih."
  )}`;

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`pointer-events-auto mx-auto flex w-fit items-center rounded-full border border-[#E6E0D4] bg-white/92 backdrop-blur-md transition-all duration-300 ease-out ${
          isCompact
            ? "gap-0 px-3.5 py-2 shadow-md"
            : "lg:gap-6 px-3.5 py-2 shadow-sm sm:px-4"
        }`}
      >
        <div className="shrink-0">
          <Logo size="sm" />
        </div>

        <div
          className={`hidden lg:flex items-center overflow-hidden transition-all duration-300 ease-out ${
            isCompact
              ? "max-w-0 opacity-0 scale-95 pointer-events-none"
              : "max-w-[960px] opacity-100 scale-100 gap-4 xl:gap-5"
          }`}
          aria-hidden={isCompact}
        >
          <nav className="flex items-center gap-1" aria-label="Navigasi utama">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  tabIndex={isCompact ? -1 : 0}
                  className={`rounded-full px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#F7F1E3] text-[#9A7222]"
                      : "text-[#5E5B54] hover:bg-[#FAF8F5] hover:text-[#121417]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#reservasi"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center justify-center rounded-full border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-1.5 text-sm font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3] whitespace-nowrap"
            >
              Reservasi
            </a>

            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#121417] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#252930] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#D4AF5A]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
