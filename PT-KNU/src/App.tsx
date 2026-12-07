import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { DocumentationSection } from './components/DocumentationSection';
import { PartnershipAndContactSection } from './components/PartnershipAndContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  const handleConsultService = (serviceName: string) => {
    setSelectedTopic(serviceName);
    const el = document.getElementById('kerjasama');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#202832]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onConsultService={handleConsultService} />
        <ProjectsSection />
        <DocumentationSection />
        <PartnershipAndContactSection preselectedSubject={selectedTopic} />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export default App;
