import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PackagesSection } from './components/PackagesSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomBar } from './components/MobileBottomBar';
import { SERVICES } from './data/services';
import { CARE_PACKAGES, type CarePackage, type VehicleTypeId } from './data/packages';

export function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[1].id
  );
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    CARE_PACKAGES[1].id
  );
  const [selectedVehicleId, setSelectedVehicleId] =
    useState<VehicleTypeId>('city-car');

  const scrollToReservation = () => {
    const el = document.getElementById('reservasi');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToReservation();
  };

  const handleSelectPackage = (pkg: CarePackage, vehicleId: VehicleTypeId) => {
    setSelectedPackageId(pkg.id);
    setSelectedVehicleId(vehicleId);
    setSelectedServiceId(pkg.recommendedServiceId);
    scrollToReservation();
  };

  return (
    <div className="min-h-screen bg-[#EEF0EF] text-[#13171B]">
      <Navbar />

      <main>
        <HeroSection />

        <ServicesSection onSelectService={handleSelectService} />

        <PackagesSection
          selectedVehicle={selectedVehicleId}
          onChangeVehicle={setSelectedVehicleId}
          onSelectPackage={handleSelectPackage}
        />

        <GallerySection />

        <ReservationSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
          selectedVehicleId={selectedVehicleId}
          onChangeVehicleId={setSelectedVehicleId}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}

export default App;
