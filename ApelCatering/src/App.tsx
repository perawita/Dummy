import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { OrderCalculatorSection } from './components/OrderCalculatorSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { CATERING_PACKAGES, type CateringPackage } from './data/packages';

export function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    CATERING_PACKAGES[0].id
  );

  const handleSelectPackageForOrder = (pkg: CateringPackage) => {
    setSelectedPackageId(pkg.id);
    const el = document.getElementById('kalkulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F1] text-[#202820]">
      <Navbar />

      <main>
        <HeroSection />

        <CatalogSection onSelectPackageForOrder={handleSelectPackageForOrder} />

        <GallerySection />

        <TestimonialsSection />

        <OrderCalculatorSection
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
        />

        <LocationSection />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export default App;
