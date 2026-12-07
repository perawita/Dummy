export type VehicleTypeId = 'city-car' | 'sedan' | 'suv' | 'mpv';

export interface VehicleType {
  id: VehicleTypeId;
  label: string;
  priceAdjustment: number; // Tambahan estimasi harga berdasarkan dimensi kendaraan
}

export interface CarePackage {
  id: string;
  name: string;
  subtitle: string;
  basePrice: number;
  image: string;
  isPopular?: boolean;
  features: string[];
  recommendedServiceId: string;
}

export const VEHICLE_TYPES: VehicleType[] = [
  { id: 'city-car', label: 'City Car', priceAdjustment: 0 },
  { id: 'sedan', label: 'Sedan', priceAdjustment: 25000 },
  { id: 'suv', label: 'SUV', priceAdjustment: 50000 },
  { id: 'mpv', label: 'MPV', priceAdjustment: 50000 },
];

/**
 * Daftar paket contoh. Harga dan fasilitas dapat diperbarui sesuai daftar resmi.
 */
export const CARE_PACKAGES: CarePackage[] = [
  {
    id: 'paket-basic',
    name: 'Paket Basic',
    subtitle: 'Cuci + Vacuum Interior',
    basePrice: 100000,
    image: '/images/service-wash.webp',
    features: [
      'Cuci mobil eksterior menyeluruh',
      'Vacuum interior kabin & bagasi',
      'Pembersihan kaca & pengkilap ban',
    ],
    recommendedServiceId: 'cuci-mobil',
  },
  {
    id: 'paket-premium',
    name: 'Paket Premium',
    subtitle: 'Detailing + Coating',
    basePrice: 250000,
    image: '/images/hero-car.webp',
    isPopular: true,
    features: [
      'Cuci mobil premium',
      'Detailing interior & eksterior',
      'Nano coating pelindung cat',
    ],
    recommendedServiceId: 'detailing',
  },
  {
    id: 'paket-luxury',
    name: 'Paket Luxury',
    subtitle: 'Full Treatment',
    basePrice: 400000,
    image: '/images/service-coating.webp',
    features: [
      'Cuci mobil & full detailing',
      'Coating perlindungan menyeluruh',
      'Poles premium multi-step',
    ],
    recommendedServiceId: 'coating',
  },
];

export function getPackagePrice(
  pkg: CarePackage,
  vehicleId: VehicleTypeId
): number {
  const vehicle = VEHICLE_TYPES.find((v) => v.id === vehicleId);
  return pkg.basePrice + (vehicle?.priceAdjustment ?? 0);
}
