import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/layout/Hero';
import { Footer } from '../components/layout/Footer';
import { TrustSection } from '../components/sections/TrustSection';
import { PromotionSection } from '../components/sections/PromotionSection';
import { ServicesGrid } from '../components/sections/ServicesGrid';
import { ClinicGallery } from '../components/sections/ClinicGallery';
import { ContactSection } from '../components/sections/ContactSection';
import { WhatsAppFloat } from '../components/ui/WhatsAppFloat';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <TrustSection />
        <ServicesGrid />
        <ClinicGallery />
        <PromotionSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
