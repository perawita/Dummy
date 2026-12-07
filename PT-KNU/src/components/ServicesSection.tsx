import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  X,
  Compass,
  Hammer,
  Shield,
  LayoutGrid,
  Truck,
  Bug,
  Droplets,
  Wrench,
} from 'lucide-react';
import {
  CONTRACTOR_SERVICES,
  type ContractorService,
} from '../data/services';

interface ServicesSectionProps {
  onConsultService: (serviceName: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  design: <Compass className="h-5 w-5" />,
  'build-renovasi': <Hammer className="h-5 w-5" />,
  'canopy-tralis': <Shield className="h-5 w-5" />,
  interior: <LayoutGrid className="h-5 w-5" />,
  'jasa-pindahan': <Truck className="h-5 w-5" />,
  'pest-control': <Bug className="h-5 w-5" />,
  'bor-sumur': <Droplets className="h-5 w-5" />,
  'perbaikan-rumah': <Wrench className="h-5 w-5" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onConsultService,
}) => {
  const [selectedService, setSelectedService] =
    useState<ContractorService | null>(null);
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
    ? CONTRACTOR_SERVICES.findIndex((s) => s.id === selectedService.id)
    : -1;

  return (
    <section
      id="layanan"
      className="border-t border-[#102438]/10 bg-[#F4F6F8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#102438] sm:text-4xl">
            Bidang Usaha &amp; Layanan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#667085]">
            Cakupan lengkap layanan Tukang Bangunan Tangerang (TBT) di bawah PT. KAMULA NUSA UNGGUL. Klik kartu untuk melihat ruang lingkup pekerjaan.
          </p>
        </div>

        {/* Balanced 2-Column Architectural Grid (4x2 on Desktop) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CONTRACTOR_SERVICES.map((service, idx) => {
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
                className="group flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-[#102438]/12 bg-white p-5 transition hover:border-[#F28C28]"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#102438] text-[#F28C28] transition-colors group-hover:bg-[#F28C28] group-hover:text-white">
                    {SERVICE_ICONS[service.id]}
                  </span>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#F28C28]">
                        {num}
                      </span>
                      <span className="text-[11px] font-semibold text-[#667085]">
                        &middot; {service.category}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-[#102438] transition-colors group-hover:text-[#F28C28] sm:text-lg">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#667085] sm:text-sm">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#102438]/12 text-[#102438] transition group-hover:border-[#F28C28] group-hover:bg-[#F28C28] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </article>
            );
          })}
        </div>
      </div>

      {/* L / r-Shaped Editorial Service Detail Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedService(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-[#102438]/15 bg-white p-0 text-[#202832] shadow-2xl"
      >
        {selectedService && (
          <div className="relative p-5 sm:p-7">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Tutup detail layanan"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[#102438]/15 bg-white text-[#667085] transition hover:bg-[#F4F6F8] hover:text-[#102438] focus:outline-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Floated Full-Left Image */}
            <div className="relative mb-5 overflow-hidden rounded-lg bg-[#102438] md:float-left md:mb-4 md:mr-6 md:w-[44%]">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="aspect-[16/10] w-full object-cover md:aspect-[4/3]"
              />
              <span className="absolute left-3 top-3 rounded-md bg-[#0B1929]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#F28C28]">
                {String(selectedIndex + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Text beside image */}
            <div className="pr-8">
              <span className="text-xs font-bold text-[#F28C28]">
                {selectedService.category}
              </span>
              <h3 className="mt-1 text-xl font-extrabold text-[#102438] sm:text-2xl">
                {selectedService.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {selectedService.description}
              </p>
            </div>

            {/* Full-Width Scope & Actions Flowing Below Image */}
            <div className="clear-both mt-5 border-t border-[#102438]/10 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#102438]">
                Ruang Lingkup Pekerjaan
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedService.scope.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#202832]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#102438]/10 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="min-h-[42px] rounded-lg border border-[#102438]/15 bg-white px-5 py-2 text-sm font-bold text-[#102438] transition hover:bg-[#F4F6F8] cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedService.name;
                    setSelectedService(null);
                    onConsultService(name);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#F28C28] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#D97719] cursor-pointer"
                >
                  <span>Konsultasi Proyek</span>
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
