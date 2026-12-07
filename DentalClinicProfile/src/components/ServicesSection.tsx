import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { DENTAL_SERVICES, DentalService } from "../data/services";
import { CLINIC_INFO } from "../data/clinic";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  const handleClose = () => {
    setSelectedService(null);
  };

  const handleReserveFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const target = document.getElementById("reservasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="layanan" className="bg-[#FAF8F5] py-16 sm:py-20 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Layanan Perawatan Gigi
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4F4D47]">
              Struktur katalog contoh kategori perawatan gigi. Daftar tindakan final akan
              disesuaikan setelah konfirmasi resmi dari pihak New Life Dental Clinic.
            </p>
          </div>
          <a
            href="#reservasi"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#9A7222] hover:text-[#121417]"
          >
            <span>Konsultasi Keluhan Anda</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-x-8 border-t border-[#E6E0D4] md:grid-cols-2">
          {DENTAL_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="flex flex-col justify-between border-b border-[#E6E0D4] py-6"
            >
              <div>
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="text-[#8E8779]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[#9A7222]">{service.category}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-[#121417]">{service.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F4D47]">
                  {service.shortDesc}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7222] hover:text-[#121417] cursor-pointer"
                >
                  <span>Detail Perawatan</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleReserveFromModal(service.title)}
                  className="text-xs font-semibold text-[#121417] hover:text-[#9A7222] cursor-pointer"
                >
                  Jadwalkan →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        className="m-auto w-[92vw] max-w-xl rounded-xl border border-[#E6E0D4] bg-white p-0 text-[#121417] shadow-2xl backdrop:bg-[#121417]/65 backdrop:backdrop-blur-xs"
        aria-labelledby="service-modal-title"
      >
        {selectedService && (
          <div className="relative p-6 sm:p-8 text-left">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup detail layanan"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] text-[#4F4D47] transition-colors hover:bg-[#F7F1E3] hover:text-[#121417] focus:outline-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold text-[#9A7222]">
              {selectedService.category}
            </span>

            <h3
              id="service-modal-title"
              className="mt-1.5 pr-10 text-xl font-bold leading-snug text-[#121417] sm:text-2xl"
            >
              {selectedService.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#4F4D47]">
              {selectedService.shortDesc}
            </p>

            <div className="mt-5 border-t border-[#E6E0D4] pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5E5B54]">
                Tujuan Umum Perawatan
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4F4D47]">
                {selectedService.purpose}
              </p>
            </div>

            <div className="mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#5E5B54]">
                Poin Konsultasi
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedService.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-[#121417]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B5892E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 border-l-2 border-[#B5892E] pl-3 text-xs leading-relaxed text-[#4F4D47]">
              {selectedService.consultationInfo}
            </p>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#E6E0D4] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Halo New Life Dental Clinic, saya ingin berkonsultasi mengenai layanan ${selectedService.title}. Mohon info jadwal yang tersedia.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#121417] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#252930]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF5A]" />
                <span>Tanya via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleReserveFromModal(selectedService.title)}
                className="inline-flex items-center justify-center rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#121417] transition-colors hover:border-[#B5892E]/50 hover:bg-[#F7F1E3] cursor-pointer"
              >
                Isi Form Reservasi
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
