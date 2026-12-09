import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { TRAVEL_BUSINESS } from "../data/travel";

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "layanan", label: "Layanan" },
  { id: "armada-tour", label: "Bus & Tour" },
  { id: "visa", label: "Visa" },
  { id: "pemesanan", label: "Pemesanan" },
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

  const quickWaUrl = `https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Halo Star Express Tours & Travel, saya ingin bertanya mengenai tiket pesawat, visa, sewa bus pariwisata, atau paket tour. Terima kasih."
  )}`;

  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`pointer-events-auto mx-auto flex w-fit items-center rounded-full border border-[#DCE5EE] bg-white/92 backdrop-blur-md transition-all duration-300 ease-out ${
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
              : "max-w-[820px] opacity-100 scale-100 gap-6"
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
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#EFF5FB] text-[#1E6FB8]"
                      : "text-[#3E5266] hover:bg-[#F4F7FA] hover:text-[#0F2942]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#pemesanan"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center justify-center rounded-full border border-[#DCE5EE] bg-[#F4F7FA] px-4 py-1.5 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#1E6FB8]/40 hover:bg-[#EFF5FB] whitespace-nowrap"
            >
              Pesan
            </a>
            <a
              href={quickWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isCompact ? -1 : 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2942] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#193d60] whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#E59500]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
