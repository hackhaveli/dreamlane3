'use client';

import { Hero } from '@/components/sections/Hero';
import { FeaturedDevelopments } from '@/components/sections/FeaturedDevelopments';
import { WhyInvest } from '@/components/sections/WhyInvest';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { FloatingWhatsApp } from '@/components/sections/FloatingWhatsApp';

export function LandingContent() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <Hero />
      <FeaturedDevelopments />
      <WhyInvest />
      <About />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
