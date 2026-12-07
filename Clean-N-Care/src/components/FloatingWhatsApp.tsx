import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(
    `Halo ${BUSINESS_INFO.name}, saya ingin konsultasi dan reservasi layanan salon mobil.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Clean N Care"
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-lg bg-[#1747C9] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1239A6] lg:inline-flex"
    >
      <MessageCircle className="h-4 w-4" />
      <span>Chat WhatsApp</span>
    </a>
  );
};
