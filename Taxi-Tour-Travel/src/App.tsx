import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { RoutesSection } from './components/RoutesSection';
import { PackagesSection } from './components/PackagesSection';
import { FleetSection } from './components/FleetSection';
import { GallerySection } from './components/GallerySection';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import type { TravelRoute } from './data/routes';
import type { TourPackage } from './data/packages';
import type { FleetVehicle } from './data/fleet';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedRoute, setSelectedRoute] = useState<string>('');
  const [selectedNotes, setSelectedNotes] = useState<string>('');

  const scrollToBooking = () => {
    const el = document.getElementById('kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToBooking();
  };

  const handleSelectRoute = (route: TravelRoute) => {
    setSelectedService(route.serviceType);
    setSelectedRoute(`${route.origin} -> ${route.destination}`);
    scrollToBooking();
  };

  const handleSelectPackage = (pkg: TourPackage) => {
    setSelectedService(pkg.name);
    setSelectedRoute(pkg.destinations.join(', '));
    setSelectedNotes(`Durasi: ${pkg.duration}`);
    scrollToBooking();
  };

  const handleSelectVehicle = (vehicle: FleetVehicle) => {
    setSelectedNotes(`Request armada: ${vehicle.name} (${vehicle.passengerCapacity})`);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-white text-[#263238]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <RoutesSection onSelectRoute={handleSelectRoute} />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <FleetSection onSelectVehicle={handleSelectVehicle} />
        <GallerySection />
        <BookingAndContactSection
          preselectedService={selectedService}
          preselectedRoute={selectedRoute}
          preselectedNotes={selectedNotes}
        />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export default App;
