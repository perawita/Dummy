import React, { useEffect, useRef, useState } from 'react';
import { Check, Clock, X, ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  const handleBookService = (serviceId: string) => {
    setSelectedService(null);
    onSelectService(serviceId);
  };

  const selectedIndex = selectedService
    ? SERVICES.findIndex((s) => s.id === selectedService.id)
    : -1;

  return (
    <section id="layanan" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Clean Editorial Header */}
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#13171B] sm:text-4xl">
            Apa yang kami kerjakan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#5B6675]">
            Pilih satu layanan sesuai kebutuhan kendaraan, atau ambil paket yang menggabungkannya.
          </p>
        </div>

        {/* Clean Workshop Row List (Zero Card-Grid Slop) */}
        <div className="mt-8 divide-y divide-[#13171B]/10 border-y border-[#13171B]/10">
          {SERVICES.map((service, idx) => {
            const numberLabel = String(idx + 1).padStart(2, '0');
            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedService(service);
                  }
                }}
                className="group grid cursor-pointer grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-[#F3F7FC]/70 sm:grid-cols-12 sm:gap-6 sm:px-3"
              >
                <div className="flex items-center gap-4 sm:col-span-4">
                  <span className="font-mono text-xs font-bold text-[#1747C9]">
                    {numberLabel}
                  </span>
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="h-11 w-16 shrink-0 rounded-md border border-[#13171B]/10 object-cover"
                  />
                  <h3 className="text-base font-bold text-[#13171B] transition-colors group-hover:text-[#1747C9] sm:text-lg">
                    {service.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#5B6675] sm:col-span-5">
                  {service.shortDesc}
                </p>

                <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#13171B]">
                    <Clock className="h-3.5 w-3.5 text-[#0789F5]" />
                    <span>± {service.estimatedDuration}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0789F5] transition group-hover:translate-x-0.5">
                    <span>Detail</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-xs text-[#5B6675]">
          * Estimasi waktu pengerjaan dapat menyesuaikan kondisi kendaraan saat pengecekan di workshop.
        </p>
      </div>

      {/* Side-by-Side Service Spec Modal: Image Left, Text Right */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedService(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-xl border border-[#13171B]/15 bg-white p-0 text-[#13171B] shadow-2xl"
      >
        {selectedService && (
          <div className="grid md:grid-cols-12">
            {/* Left: Clean Full-Height Image */}
            <div className="relative min-h-[220px] bg-[#11161C] md:col-span-5 md:min-h-[380px]">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-md bg-[#11161C]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#F5C518]">
                {String(selectedIndex + 1).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Tutup detail layanan"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg bg-[#11161C]/80 text-white transition hover:bg-[#11161C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C518] md:hidden cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Right: Text & Details */}
            <div className="relative flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Tutup detail layanan"
                className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[#13171B]/15 text-[#55606E] transition hover:bg-[#EEF0EF] hover:text-[#13171B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1747C9] md:absolute md:right-5 md:top-5 md:flex cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2.5 pr-8">
                  <h3 className="text-2xl font-extrabold text-[#13171B]">
                    {selectedService.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF0EF] px-2.5 py-1 text-xs font-semibold text-[#13171B]">
                    <Clock className="h-3.5 w-3.5 text-[#1747C9]" />
                    ± {selectedService.estimatedDuration}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#55606E]">
                  {selectedService.details}
                </p>

                <div className="mt-5 border-t border-[#13171B]/10 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#13171B]">
                    Tahapan Pengerjaan
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedService.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#13171B]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1747C9]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="min-h-[44px] rounded-lg border border-[#13171B]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#13171B] transition hover:bg-[#EEF0EF] cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => handleBookService(selectedService.id)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#1747C9] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1239A6] cursor-pointer"
                >
                  <span>Reservasi Layanan</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
