import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileBottomBar } from "./components/MobileBottomBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ServicesSection } from "./components/ServicesSection";
import { PackagesSection } from "./components/PackagesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { MuaAndHantaranSection } from "./components/MuaAndHantaranSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ConsultationAndContactSection } from "./components/ConsultationAndContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { useActiveSection } from "./hooks/useActiveSection";

const SECTION_IDS = [
  "beranda",
  "tentang",
  "layanan",
  "paket",
  "portofolio",
  "mua-hantaran",
  "testimoni",
  "konsultasi",
];

export function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const [preselectedService, setPreselectedService] = useState("");
  const [preselectedPackage, setPreselectedPackage] = useState("");

  return (
    <div className="min-h-screen bg-[#080808] text-white antialiased">
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setPreselectedService} />
        <PackagesSection onSelectPackage={setPreselectedPackage} />
        <PortfolioSection />
        <MuaAndHantaranSection />
        <TestimonialsSection />
        <ConsultationAndContactSection
          preselectedService={preselectedService}
          preselectedPackage={preselectedPackage}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomBar activeSection={activeSection} />
    </div>
  );
}

export default App;
