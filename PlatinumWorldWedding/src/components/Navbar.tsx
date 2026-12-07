import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { BUSINESS_INFO } from "../data/business";

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "layanan", label: "Layanan" },
  { id: "paket", label: "Paket" },
  { id: "portofolio", label: "Portofolio" },
  { id: "mua-hantaran", label: "MUA & Hantaran" },
  { id: "konsultasi", label: "Kontak" },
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

  const quickWaUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo Platinum World Wedding, saya ingin berkonsultasi mengenai layanan dan paket pernikahan. Terima kasih."
  )}`;

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`pointer-events-auto mx-auto flex w-fit items-center rounded-full border border-[#D4AF37]/30 bg-[#080808]/92 backdrop-blur-md transition-all duration-300 ease-out ${
          isCompact
            ? "gap-0 px-3.5 py-2 shadow-lg shadow-black/40"
            : "lg:gap-6 px-3.5 py-2 shadow-md shadow-black/30 sm:px-4"
        }`}
      >
        <div className="shrink-0">
          <Logo size="sm" variant="dark" />
        </div>

        <div
          className={`hidden lg:flex items-center overflow-hidden transition-all duration-300 ease-out ${
            isCompact
              ? "max-w-0 opacity-0 scale-95 pointer-events-none"
              : "max-w-[860px] opacity-100 scale-100 gap-5"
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
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#D4AF37]/15 text-[#E8D5A3]"
                      : "text-[#B8B2A6] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#konsultasi"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center justify-center rounded-full border border-[#D4AF37]/40 bg-transparent px-4 py-1.5 text-xs font-semibold text-[#E8D5A3] transition-colors hover:bg-[#D4AF37]/15 whitespace-nowrap"
            >
              Konsultasi
            </a>

            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-4 py-1.5 text-xs font-bold text-[#080808] transition-colors hover:bg-[#E8D5A3] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
