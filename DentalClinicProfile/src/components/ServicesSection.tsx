import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { DENTAL_SERVICES, DentalService } from "../data/services";
import { CLINIC_INFO } from "../data/clinic";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

const SERVICE_CATEGORIES = [
  "Semua",
  "Pemeriksaan Umum",
  "Pencegahan",
  "Konservasi Gigi",
  "Estetika",
  "Ortodonti",
  "Pedodonti",
] as const;

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [selectedService, setSelectedService] = useState<DentalService | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredServices =
    activeCategory === "Semua"
      ? DENTAL_SERVICES
      : DENTAL_SERVICES.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedService) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedService]);

  const handleClose = () => setSelectedService(null);

  const handleReserveFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const target =
      document.getElementById("reservasi-form") ?? document.getElementById("reservasi");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="layanan" className="bg-[#FAF8F5] py-14 sm:py-18 border-b border-[#E6E0D4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#121417] sm:text-3xl">
              Layanan Perawatan Gigi
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#4F4D47]">
              Pilih kategori perawatan untuk melihat detail atau menjadwalkan konsultasi.
            </p>
          </div>
          <a
            href="#reservasi-form"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#9A7222] hover:text-[#121417]"
          >
            <span>Reservasi Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Audy-style Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori layanan"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#121417] text-[#D4AF5A]"
                    : "border border-[#E6E0D4] bg-white text-[#4F4D47] hover:border-[#B5892E] hover:text-[#121417]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E0D4] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B5892E]/60 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="relative h-48 w-full overflow-hidden bg-[#EFECE6] text-left focus:outline-none cursor-pointer"
                aria-label={`Lihat detail ${service.title}`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={640}
                  height={360}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121417]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 text-left">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#9A7222]">
                    {service.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#121417] group-hover:text-[#9A7222] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4F4D47]">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F0ECE3] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-semibold text-[#5E5B54] transition-colors hover:text-[#121417] cursor-pointer"
                  >
                    Lihat Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReserveFromModal(service.title)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#121417] transition-colors group-hover:border-[#121417] group-hover:bg-[#121417] group-hover:text-white cursor-pointer"
                  >
                    <span>Jadwalkan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleClose();
        }}
        className="m-auto w-[92vw] max-w-xl overflow-hidden rounded-xl border border-[#E6E0D4] bg-white p-0 text-[#121417] shadow-2xl backdrop:bg-[#121417]/65 backdrop:backdrop-blur-xs"
        aria-labelledby="service-modal-title"
      >
        {selectedService && (
          <div className="text-left">
            <div className="relative border-b border-[#E6E0D4] bg-[#FAF8F5] px-6 py-5 sm:px-7">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail layanan"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E0D4] bg-white text-[#4F4D47] transition-colors hover:bg-[#F7F1E3] hover:text-[#121417] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#9A7222]">
                {selectedService.category}
              </p>
              <h3
                id="service-modal-title"
                className="mt-1 pr-10 text-xl font-bold text-[#121417]"
              >
                {selectedService.title}
              </h3>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <p className="text-sm leading-relaxed text-[#4F4D47]">
                {selectedService.shortDesc}
              </p>

              <ul className="space-y-2 border-t border-[#E6E0D4] pt-4">
                {selectedService.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-[#121417]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B5892E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="border-l-2 border-[#B5892E] pl-3 text-xs text-[#4F4D47]">
                {selectedService.consultationInfo}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E0D4] bg-[#FAF8F5] px-6 py-4 sm:px-7">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
                  `Halo New Life Dental Clinic, saya ingin berkonsultasi mengenai layanan ${selectedService.title}. Mohon info jadwal yang tersedia.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9A7222] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#825f1b]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Tanya via WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => handleReserveFromModal(selectedService.title)}
                className="rounded-lg border border-[#E6E0D4] bg-white px-4 py-2 text-xs font-semibold text-[#121417] transition-colors hover:bg-[#F7F1E3] cursor-pointer"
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
