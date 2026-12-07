export interface FleetVehicle {
  id: string;
  name: string;
  type: string;
  passengerCapacity: string;
  luggageCapacity: string;
  facilities: string[];
  usageNote: string;
  image: string;
}

/**
 * Contoh armada untuk kebutuhan mockup awal.
 * Ganti dengan jenis kendaraan & foto asli milik TAXI TOUR TRAVEL BY PAJRI.
 */
export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'fleet-mpv',
    name: 'MPV Keluarga (Contoh: Avanza / Xpander)',
    type: 'MPV',
    passengerCapacity: 'Hingga 6 penumpang',
    luggageCapacity: '2–3 koper ukuran sedang',
    facilities: ['AC Double Blower', 'Audio & Charger Port', 'Kabin Bersih'],
    usageNote:
      'Ideal untuk antar-jemput bandara, perjalanan dalam kota, dan wisata keluarga kecil.',
    image: '/images/fleet-mpv.svg',
  },
  {
    id: 'fleet-suv',
    name: 'SUV / Medium MPV (Contoh: Innova / SUV)',
    type: 'SUV / Medium MPV',
    passengerCapacity: 'Hingga 6–7 penumpang',
    luggageCapacity: '3–4 koper',
    facilities: ['Suspensi Nyaman', 'AC Sejuk', 'Legroom Luas'],
    usageNote:
      'Cocok untuk perjalanan antar-kota jarak jauh, tamu dinas, maupun medan wisata.',
    image: '/images/fleet-suv.svg',
  },
  {
    id: 'fleet-van',
    name: 'Minibus / Van Rombongan (Contoh: HiAce)',
    type: 'Minibus / Van',
    passengerCapacity: '10–14 penumpang',
    luggageCapacity: 'Bagasi luas untuk rombongan',
    facilities: ['Kabin Tinggi & Lega', 'AC Merata', 'Kursi Nyaman'],
    usageNote:
      'Pilihan tepat untuk rombongan keluarga besar, outing perusahaan, dan wisata grup.',
    image: '/images/fleet-van.svg',
  },
];
