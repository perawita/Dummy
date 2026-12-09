import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { TRAVEL_BUSINESS } from "../data/travel";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = `https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    "Halo Star Express Tours & Travel, saya ingin bertanya mengenai tiket pesawat, visa, sewa bus pariwisata, atau paket tour. Terima kasih."
  )}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Star Express Tours & Travel"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={`fixed bottom-18 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#E59500]/60 bg-[#0F2942] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-300 ease-out hover:scale-105 hover:bg-[#193d60] lg:bottom-6 lg:right-6 ${
        isVisible
          ? "translate-y-0 opacity-100 pointer-events-auto"
          : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <MessageCircle className="h-5 w-5 text-[#F5B942]" />
      <span className="hidden sm:inline">Chat Admin</span>
    </a>
  );
}
