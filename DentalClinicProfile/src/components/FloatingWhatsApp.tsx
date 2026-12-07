import { MessageCircle } from "lucide-react";
import { CLINIC_INFO } from "../data/clinic";

export function FloatingWhatsApp() {
  const waUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo New Life Dental Clinic, saya ingin berkonsultasi dan menanyakan jadwal kunjungan. Terima kasih."
  )}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp New Life Dental Clinic"
      className="fixed bottom-18 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#B5892E]/60 bg-[#121417] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1E2228] lg:bottom-6 lg:right-6"
    >
      <MessageCircle className="h-5 w-5 text-[#D4AF5A]" />
      <span className="hidden sm:inline">Chat Klinik</span>
    </a>
  );
}
