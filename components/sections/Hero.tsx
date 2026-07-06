'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, MessageCircle, ArrowDown } from 'lucide-react';
import { SkylineParallax } from './SkylineParallax';
import { GoldParticles } from '@/components/animations/GoldParticles';
import { Magnetic } from '@/components/animations/Magnetic';
import { contactInfo } from '@/lib/content';

export function Hero() {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 600], [0, 120]);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
    `Hello ${contactInfo.contactPerson}, I'd like to know more about Dream Lane Properties.`
  )}`;

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      <SkylineParallax />

      {/* Gold particles drifting behind headline */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <GoldParticles count={32} />
      </div>

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, hsl(240 10% 3.5% / 0.6) 100%)',
        }}
      />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-30 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-px w-12 bg-gold/50" />
          <span className="font-sans-body text-[11px] font-light uppercase tracking-[0.4em] text-champagne/80">
            Dubai · United Arab Emirates
          </span>
          <span className="h-px w-12 bg-gold/50" />
        </motion.div>

        {/* Brand name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-display text-5xl font-light leading-[1.05] text-foreground sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block">Dream Lane</span>
          <span className="block gold-gradient-text font-medium italic">Properties</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-6 font-serif-display text-xl font-light italic text-champagne/90 sm:text-2xl md:text-3xl"
        >
          Live the Dream. Own Dubai.
        </motion.p>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-5 max-w-xl font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base"
        >
          Luxury homes, smart investments, and lifestyle living in the world's most
          dynamic city. Curated residences from Dubai's finest developers.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Magnetic href={whatsappLink} strength={0.4}>
            <div className="animate-pulse-gold flex items-center gap-3 rounded-sm border border-gold-bright bg-gold/10 px-8 py-4 font-sans-body text-sm font-medium uppercase tracking-[0.2em] text-gold-bright transition-colors hover:bg-gold/20">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </div>
          </Magnetic>

          <Magnetic href={`tel:${contactInfo.phone}`} strength={0.4}>
            <div className="flex items-center gap-3 rounded-sm border border-border bg-white/5 px-8 py-4 font-sans-body text-sm font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold/40 hover:bg-white/10">
              <Phone className="h-4 w-4 text-gold" />
              {contactInfo.phoneDisplay}
            </div>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-sans-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Explore
          </span>
          <ArrowDown className="h-4 w-4 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
