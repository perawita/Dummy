import React from 'react';
import { Users, Briefcase, Check, ArrowRight } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/fleet';

interface FleetSectionProps {
  onSelectVehicle: (vehicle: FleetVehicle) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({
  onSelectVehicle,
}) => {
  return (
    <section
      id="armada"
      className="border-t border-[#0D4C6B]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0D4C6B] sm:text-4xl">
            Armada &amp; Kendaraan
          </h2>
          <p className="mt-2.5 text-base leading-[1.55] text-[#5B6B79]">
            Pilihan kendaraan yang terawat dan nyaman untuk kebutuhan perjalanan Anda (contoh tipe armada).
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {FLEET_VEHICLES.map((vehicle) => (
            <article
              key={vehicle.id}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-[#0D4C6B]/12 bg-[#F0F7FA]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0D4C6B]">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-xs font-bold text-[#0EA5E9]">
                  {vehicle.type}
                </span>
                <h3 className="mt-1 text-lg font-extrabold text-[#0D4C6B]">
                  {vehicle.name}
                </h3>

                <div className="mt-3 space-y-1.5 text-xs font-semibold text-[#1E293B]">
                  <p className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                    <span>{vehicle.passengerCapacity}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                    <span>{vehicle.luggageCapacity}</span>
                  </p>
                </div>

                <ul className="mt-4 flex-1 space-y-1.5 border-t border-[#0D4C6B]/10 pt-3.5 text-xs text-[#5B6B79]">
                  {vehicle.facilities.map((fac, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#0EA5E9]" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-xs leading-relaxed text-[#5B6B79]">
                  {vehicle.usageNote}
                </p>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(vehicle)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D4C6B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0EA5E9] cursor-pointer sm:text-sm"
                  >
                    <span>Cek Ketersediaan</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
