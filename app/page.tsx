'use client';

import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import FeaturedAdventures from '@/components/sections/FeaturedAdventures';
import ScenicBanner from '@/components/sections/ScenicBanner';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import ClientReviews from '@/components/sections/ClientReviews';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackgroundEffects from '@/components/effects/BackgroundEffects';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-900 overflow-hidden">
      <BackgroundEffects />
      <Header />

      <HeroSection />
      <AboutSection />
      <FeaturedAdventures />
      <ScenicBanner />
      <WhyChooseUs />
      <ClientReviews />
      <FAQSection />
      <CTASection />

      <Footer />
    </main>
  );
}
