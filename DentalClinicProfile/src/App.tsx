import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileBottomBar } from "./components/MobileBottomBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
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
  "dokter",
  "fasilitas",
  "ulasan",
  "reservasi",
  "kontak",
];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [preselectedService, setPreselectedService] = useState("");
  const [preselectedDoctor, setPreselectedDoctor] = useState("");

  return (
    <div className="min-h-screen bg-white text-[#121417] antialiased">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setPreselectedService} />
        <DoctorsSection onSelectDoctor={setPreselectedDoctor} />
        <FacilitiesSection />
        <TestimonialsSection />
        <AppointmentAndContactSection
          preselectedService={preselectedService}
          preselectedDoctor={preselectedDoctor}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar activeSection={activeSection} />
    </div>
  );
}

export default App;
