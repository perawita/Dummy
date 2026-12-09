import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileBottomBar } from "./components/MobileBottomBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { FleetAndToursSection } from "./components/FleetAndToursSection";
import { VisaSection } from "./components/VisaSection";
import { BookingAndContactSection } from "./components/BookingAndContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTION_IDS = [
  "beranda",
  "tentang",
  "layanan",
  "armada-tour",
  "visa",
  "pemesanan",
];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [preselectedService, setPreselectedService] = useState("");
  const [preselectedDetail, setPreselectedDetail] = useState("");

  return (
    <div className="min-h-screen bg-white text-[#0F2942] antialiased">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setPreselectedService} />
        <FleetAndToursSection onSelectItem={setPreselectedDetail} />
        <VisaSection />
        <BookingAndContactSection
          preselectedService={preselectedService}
          preselectedDetail={preselectedDetail}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar activeSection={activeSection} />
    </div>
  );
}

export default App;
