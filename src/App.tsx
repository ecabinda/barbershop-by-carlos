import React, { useState } from 'react';
import { TranslationProvider } from './hooks/useTranslation';
import { BookingProvider } from './context/BookingContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ServicesSection } from './sections/ServicesSection';
import { AboutSection } from './sections/AboutSection';
import { GallerySection } from './sections/GallerySection';
import { ReviewsSection } from './sections/ReviewsSection';
import { ContactSection } from './sections/ContactSection';
import { FaqSection } from './sections/FaqSection';
import { Footer } from './sections/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PrivacyModal } from './components/PrivacyModal';
import { SpotlightCursor } from './components/effects/SpotlightCursor';
import { LuxuryMarquee } from './components/effects/LuxuryMarquee';
import { ScrollProgress } from './components/effects/ScrollProgress';

export const AppContent: React.FC = () => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian text-ivory selection:bg-gold selection:text-obsidian flex flex-col font-sans relative">
      {/* Top 2px Golden Reading Progress Bar */}
      <ScrollProgress />

      {/* Ambient Cursor Spotlight (naocodei.com) */}
      <SpotlightCursor />

      {/* Fixed Luxury Navigation */}
      <Navbar onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Main Editorial Content */}
      <main className="flex-1">
        <HeroSection />
        
        {/* Infinite Luxury Marquee Ribbon */}
        <LuxuryMarquee />

        <ServicesSection />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
        <FaqSection />
      </main>

      {/* Footer with Oversized Typographic Watermark & Magnetic Back to Top */}
      <Footer onOpenPrivacy={() => setPrivacyModalOpen(true)} />

      {/* Multi-step WhatsApp Booking Modal */}
      <BookingModal />

      {/* Persistent Floating WhatsApp CTA with Magnetic Pull */}
      <FloatingWhatsApp />

      {/* Privacy Policy Modal */}
      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <TranslationProvider>
      <BookingProvider>
        <AppContent />
      </BookingProvider>
    </TranslationProvider>
  );
};

export default App;
