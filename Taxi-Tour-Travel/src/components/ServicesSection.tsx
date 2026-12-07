import React, { useEffect, useRef, useState } from 'react';
import {
  Plane,
  Building2,
  Route,
  UserCheck,
  Users,
  Compass,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react';
import {
  TRANSPORT_SERVICES,
  type TransportService,
} from '../data/services';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'antar-jemput-bandara': <Plane className="h-5 w-5" />,
  'transportasi-dalam-kota': <Building2 className="h-5 w-5" />,
  'transportasi-antar-kota': <Route className="h-5 w-5" />,
  'sewa-kendaraan-pengemudi': <UserCheck className="h-5 w-5" />,
  'transportasi-rombongan': <Users className="h-5 w-5" />,
  'perjalanan-khusus': <Compass className="h-5 w-5" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const [selectedService, setSelectedService] =
    useState<TransportService | null>(null);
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

  const selectedIndex = selectedService
    ? TRANSPORT_SERVICES.findIndex((s) => s.id === selectedService.id)
    : -1;

  return (
    <section
      id="layanan"
      className="border-t border-[#0D4C6B]/10 bg-[#F0F7FA] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B] sm:text-4xl">
            Layanan Transportasi
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#5B6B79]">
            Pilihan layanan transportasi yang fleksibel untuk perjalanan pribadi, keluarga, maupun rombongan.
          </p>
        </div>

        {/* Balanced 2-Column Grid (3x2) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TRANSPORT_SERVICES.map((service, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <article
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
                className="group flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-[#0D4C6B]/12 bg-white p-5 transition hover:border-[#0EA5E9]"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0D4C6B] text-[#F59E0B] transition-colors group-hover:bg-[#0EA5E9] group-hover:text-white">
                    {SERVICE_ICONS[service.id]}
                  </span>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0EA5E9]">
                        {num}
                      </span>
                      <span className="text-[11px] font-semibold text-[#5B6B79]">
                        &middot; {service.category}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-[#0D4C6B] transition-colors group-hover:text-[#0EA5E9] sm:text-lg">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5B6B79] sm:text-sm">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#0D4C6B]/12 text-[#0D4C6B] transition group-hover:border-[#0EA5E9] group-hover:bg-[#0EA5E9] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </article>
            );
          })}
        </div>
      </div>

      {/* L / r-Shaped Service Detail Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedService(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-[#0D4C6B]/15 bg-white p-0 text-[#1E293B] shadow-2xl"
      >
        {selectedService && (
          <div className="relative p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup detail layanan"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#0D4C6B]/15 bg-white text-[#5B6B79] transition hover:bg-[#F0F7FA] hover:text-[#0D4C6B] focus:outline-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mb-5 overflow-hidden rounded-lg bg-[#0D4C6B] md:float-left md:mb-4 md:mr-6 md:w-[44%]">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              />
              <span className="absolute left-3 top-3 rounded-md bg-[#11698E]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#F59E0B]">
                {String(selectedIndex + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="pr-8">
              <span className="text-xs font-bold text-[#0EA5E9]">
                {selectedService.category}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#0D4C6B] sm:text-2xl">
                {selectedService.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5B6B79]">
                {selectedService.description}
              </p>
            </div>

            <div className="clear-both mt-5 border-t border-[#0D4C6B]/10 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D4C6B]">
                Informasi Penggunaan Layanan
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedService.usageNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0EA5E9]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#0D4C6B]/10 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="min-h-[42px] rounded-lg border border-[#0D4C6B]/15 bg-white px-5 py-2 text-sm font-bold text-[#0D4C6B] transition hover:bg-[#F0F7FA] cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedService.name;
                    setSelectedService(null);
                    onSelectService(name);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F59E0B] px-5 py-2 text-sm font-bold text-[#0D4C6B] transition hover:bg-[#D97706] hover:text-white cursor-pointer"
                >
                  <span>Pesan Layanan Ini</span>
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
