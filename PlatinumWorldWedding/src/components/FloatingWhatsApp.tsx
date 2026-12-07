import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "../data/business";

export function FloatingWhatsApp() {
  const waUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo Platinum World Wedding, saya ingin berkonsultasi mengenai layanan wedding & dekorasi acara. Terima kasih."
  )}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi WhatsApp Platinum World Wedding"
      className="fixed bottom-18 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/55 bg-[#080808] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#1A1A1A] lg:bottom-6 lg:right-6"
    >
      <MessageCircle className="h-5 w-5 text-[#D4AF37]" />
      <span className="hidden sm:inline">Chat {BUSINESS_INFO.contactPerson}</span>
    </a>
  );
}
