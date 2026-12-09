import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileBottomBar } from "./components/MobileBottomBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { ResultsGallerySection } from "./components/ResultsGallerySection";
import { DoctorsSection } from "./components/DoctorsSection";
import { FacilitiesSection } from "./components/FacilitiesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { AppointmentAndContactSection } from "./components/AppointmentAndContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTION_IDS = [
  "beranda",
  "tentang",
  "layanan",
  "hasil",
  "dokter",
  "fasilitas",
  "ulasan",
  "reservasi",
  "kontak",
];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [preselectedService, setPreselectedService] = useState("");
  const [serviceTick, setServiceTick] = useState(0);
  const [preselectedDoctor, setPreselectedDoctor] = useState("");
  const [doctorTick, setDoctorTick] = useState(0);

  const handleSelectService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    setServiceTick((t) => t + 1);
  };

  const handleSelectDoctor = (doctorName: string) => {
    setPreselectedDoctor(doctorName);
    setDoctorTick((t) => t + 1);
  };

  return (
    <div className="min-h-screen bg-white text-[#121417] antialiased">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ResultsGallerySection onSelectService={handleSelectService} />
        <DoctorsSection onSelectDoctor={handleSelectDoctor} />
        <FacilitiesSection />
        <TestimonialsSection />
        <AppointmentAndContactSection
          preselectedService={preselectedService}
          serviceTick={serviceTick}
          preselectedDoctor={preselectedDoctor}
          doctorTick={doctorTick}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar activeSection={activeSection} />
    </div>
  );
}

export default App;
