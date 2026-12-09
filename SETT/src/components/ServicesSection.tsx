import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { TRAVEL_BUSINESS, TRAVEL_SERVICES, TravelService } from "../data/travel";

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  "tiket-pesawat": "/images/hero-flight.jpg",
  "pengurusan-visa": "/images/hero-visa.jpg",
  "bus-pariwisata": "/images/bus-big.jpg",
  "paket-tour": "/images/tour-bunaken.jpg",
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<TravelService | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  const handleBookFromModal = (serviceTitle: string) => {
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const target = document.getElementById("pemesanan");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="layanan" className="bg-[#F4F7FA] py-14 sm:py-18 border-b border-[#DCE5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2942] sm:text-3xl">
              Layanan Utama
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#3E5266]">
              Pilih layanan yang Anda butuhkan untuk cek rincian atau pesan langsung.
            </p>
          </div>
          <a
            href="#pemesanan"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1E6FB8] hover:text-[#0F2942]"
          >
            <span>Pesan Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAVEL_SERVICES.map((service, idx) => {
            const imgSrc = SERVICE_IMAGES[service.id] ?? "/images/hero-flight.jpg";
            return (
              <article
                key={service.id}
                className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-xl bg-[#0F2942] text-left"
              >
                <img
                  src={imgSrc}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={640}
                  height={480}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#081726] via-[#081726]/55 to-[#081726]/10"
                />

                <span className="absolute right-4 top-4 text-xs font-bold tracking-wider text-white/75">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className="relative p-5 text-white">
                  <p className="text-[11px] font-semibold text-[#F5B942]">
                    {service.category}
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-snug text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CBD8E6]">
                    {service.shortDesc}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="text-[#F5B942] hover:text-white transition-colors cursor-pointer"
                    >
                      Rincian
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookFromModal(service.title)}
                      className="text-white hover:text-[#F5B942] transition-colors cursor-pointer"
                    >
                      Pesan →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onCancel={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) handleClose();
        }}
        className="m-auto w-[92vw] max-w-lg overflow-hidden rounded-xl border border-[#DCE5EE] bg-white p-0 text-[#0F2942] shadow-2xl backdrop:bg-[#0F2942]/65 backdrop:backdrop-blur-xs"
        aria-labelledby="sett-service-modal-title"
      >
        {selectedService && (
          <div className="text-left">
            <div className="relative border-b border-[#DCE5EE] bg-[#F4F7FA] px-6 py-5 sm:px-7">
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup detail layanan"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5EE] bg-white text-[#3E5266] transition-colors hover:bg-[#EFF5FB] hover:text-[#0F2942] focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold text-[#1E6FB8]">
                {selectedService.category}
              </p>
              <h3
                id="sett-service-modal-title"
                className="mt-1 pr-10 text-xl font-bold text-[#0F2942]"
              >
                {selectedService.title}
              </h3>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <p className="text-sm leading-relaxed text-[#3E5266]">
                {selectedService.shortDesc}
              </p>

              <ul className="space-y-2 border-t border-[#DCE5EE] pt-4">
                {selectedService.details.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#0F2942]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6FB8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="border-l-2 border-[#E59500] pl-3 text-xs text-[#3E5266]">
                <strong>Tips Pemesanan:</strong> {selectedService.bookingHint}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5EE] bg-[#F4F7FA] px-6 py-4 sm:px-7">
              <a
                href={`https://wa.me/${TRAVEL_BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                  `Halo Star Express Tours & Travel, saya ingin bertanya mengenai layanan ${selectedService.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#193d60]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#E59500]" />
                <span>Chat WhatsApp Admin</span>
              </a>

              <button
                type="button"
                onClick={() => handleBookFromModal(selectedService.title)}
                className="rounded-lg border border-[#DCE5EE] bg-white px-4 py-2 text-xs font-semibold text-[#0F2942] transition-colors hover:bg-[#EFF5FB] cursor-pointer"
              >
                Isi Form Pemesanan
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
