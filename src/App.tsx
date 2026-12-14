import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuoteSection } from './components/QuoteSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { type EventType } from './utils/quote';

export default function App() {
  const [selection, setSelection] = useState<{
    eventType: EventType | '';
    theme: string;
    nonce: number;
  }>({ eventType: '', theme: '', nonce: 0 });

  const scrollToQuote = () => {
    const element = document.getElementById('orcamento');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (eventType: EventType) => {
    setSelection((prev) => ({
      eventType,
      theme: prev.theme,
      nonce: prev.nonce + 1,
    }));
    scrollToQuote();
  };

  const handleRequestSimilar = (eventType: EventType, themeHint: string) => {
    setSelection((prev) => ({
      eventType,
      theme: themeHint,
      nonce: prev.nonce + 1,
    }));
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1B18]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <GallerySection onRequestSimilar={handleRequestSimilar} />
        <TestimonialsSection />
        <QuoteSection selection={selection} />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
