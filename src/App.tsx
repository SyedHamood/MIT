import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AdminQuickBar } from './components/AdminQuickBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientTicker } from './components/ClientTicker';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { TeamSection } from './components/TeamSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { PortalModal } from './components/PortalModal';
import { PortalView } from './components/PortalView';
import { AuthModal } from './components/AuthModal';

function AppContent() {
  const { isStandalonePortal } = useApp();

  // If opened directly as standalone portal in new tab
  if (isStandalonePortal) {
    return <PortalView />;
  }

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#141518] flex flex-col font-sans-body selection:bg-[#c2593f] selection:text-white">
      {/* Top bar ONLY displayed if an ADMIN is logged in */}
      <AdminQuickBar />

      {/* Corporate Sticky Navbar */}
      <Navbar />

      {/* Main Corporate Sections with High Contrast & Editorial Rhythm */}
      <main className="flex-1">
        <Hero />
        <ClientTicker />
        <ServicesSection />
        <WhyChooseUs />
        <CaseStudiesSection />
        <SustainabilitySection />
        <TeamSection />
        <ContactFormSection />
      </main>

      {/* Clear Minimal Footer */}
      <Footer />

      {/* Overlays / Modals */}
      <ServiceDetailModal />
      <PortalModal />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
