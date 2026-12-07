import React from 'react';
import { Check, Car } from 'lucide-react';
import {
  CARE_PACKAGES,
  VEHICLE_TYPES,
  getPackagePrice,
  type CarePackage,
  type VehicleTypeId,
} from '../data/packages';
import { formatRupiah } from '../data/business';

interface PackagesSectionProps {
  selectedVehicle: VehicleTypeId;
  onChangeVehicle: (vehicleId: VehicleTypeId) => void;
  onSelectPackage: (pkg: CarePackage, vehicleId: VehicleTypeId) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  selectedVehicle,
  onChangeVehicle,
  onSelectPackage,
}) => {
  const activeVehicleObj = VEHICLE_TYPES.find((v) => v.id === selectedVehicle);

  return (
    <section
      id="paket"
      className="border-y border-white/10 bg-[#1B2128] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left-Aligned Title + Vehicle Category Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Tiga paket, harga tetap
            </h2>
            <p className="mt-2.5 text-base leading-[1.55] text-white/75">
              Harga berlaku untuk mobil ukuran sedang. Pilih jenis kendaraan untuk melihat penyesuaian tarif sebelum pengerjaan.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75">
              <Car className="h-4 w-4 text-[#F5C518]" />
              <span>Jenis kendaraan</span>
            </span>
            <div
              role="radiogroup"
              aria-label="Pilih kategori kendaraan"
              className="flex flex-wrap gap-2"
            >
              {VEHICLE_TYPES.map((vehicle) => {
                const isActive = vehicle.id === selectedVehicle;
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => onChangeVehicle(vehicle.id)}
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                      isActive
                        ? 'bg-[#F5C518] text-[#13171B]'
                        : 'border border-white/15 bg-[#14181C] text-white/80 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {vehicle.label}
                  </button>
                );
              })}
            </div>
            {activeVehicleObj && activeVehicleObj.priceAdjustment > 0 && (
              <p className="text-xs text-white/60">
                Penyesuaian {activeVehicleObj.label}: +
                {formatRupiah(activeVehicleObj.priceAdjustment)}
              </p>
            )}
          </div>
        </div>

        {/* 3 Equal-Height Workshop Ticket Cards */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {CARE_PACKAGES.map((pkg, idx) => {
            const price = getPackagePrice(pkg, selectedVehicle);
            const isPopular = Boolean(pkg.isPopular);
            const shortName = pkg.name.replace('Paket ', '');
            const ticketNo = String(idx + 1).padStart(2, '0');

            return (
              <article
                key={pkg.id}
                className={`flex h-full flex-col rounded-lg p-6 transition ${
                  isPopular
                    ? 'border border-[#5C86F2] bg-[#1747C9] text-white'
                    : 'border border-white/12 bg-white text-[#13171B]'
                }`}
              >
                {/* Workshop Ticket Header */}
                <div
                  className={`border-b pb-5 ${
                    isPopular
                      ? 'border-white/25'
                      : 'border-dashed border-[#13171B]/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-mono font-bold ${
                        isPopular ? 'text-[#F5C518]' : 'text-[#55606E]'
                      }`}
                    >
                      PAKET {ticketNo}
                    </span>
                    <span
                      className={`font-semibold ${
                        isPopular ? 'text-[#F5C518]' : 'text-[#55606E]'
                      }`}
                    >
                      {isPopular ? 'Paling banyak dipilih' : pkg.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                    {shortName}
                  </h3>

                  <p
                    className={`mt-3 text-3xl font-extrabold tracking-tight ${
                      isPopular ? 'text-white' : 'text-[#1747C9]'
                    }`}
                  >
                    {formatRupiah(price)}
                  </p>
                </div>

                {/* Ticket Items */}
                <ul className="mt-5 flex-1 space-y-3 text-sm">
                  {pkg.features.map((feat, featIdx) => (
                    <li key={featIdx} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isPopular ? 'text-[#F5C518]' : 'text-[#1747C9]'
                        }`}
                      />
                      <span
                        className={isPopular ? 'text-white/95' : 'text-[#13171B]'}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Aligned Bottom Action Button */}
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg, selectedVehicle)}
                    className={`min-h-[46px] w-full rounded-lg px-4 py-3 text-sm font-bold transition cursor-pointer ${
                      isPopular
                        ? 'bg-[#F5C518] text-[#13171B] hover:bg-[#ffd43b]'
                        : 'bg-[#1B2128] text-white hover:bg-[#13171B]'
                    }`}
                  >
                    Pilih {shortName}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
