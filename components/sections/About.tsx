'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/animations/Reveal';
import { contactInfo } from '@/lib/content';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.25]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      {/* Parallax background layer */}
      <motion.div
        style={reduceMotion ? {} : { y: bgY, scale: bgScale }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, hsl(240 10% 3.5% / 0.92) 0%, hsl(240 10% 3.5% / 0.85) 50%, hsl(240 10% 3.5% / 0.95) 100%)',
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="font-sans-body text-[11px] font-light uppercase tracking-[0.4em] text-gold/80">
              Our Story
            </span>
            <div className="mt-4 h-px w-16 gold-line" />
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              About Dream Lane
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 space-y-6 text-center">
            <p className="font-serif-display text-xl font-light italic leading-relaxed text-champagne/90 sm:text-2xl">
              &ldquo;We don&apos;t just sell properties — we open doors to a life
              most people only dream about.&rdquo;
            </p>

            <div className="mx-auto h-px w-12 bg-gold/40" />

            <p className="font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              {/* CLIENT: Replace this placeholder copy with your real founding story */}
              Dream Lane Properties LLC was founded with a singular vision: to make
              luxury living in Dubai accessible, transparent, and genuinely rewarding
              for investors and homeowners alike. Based in the heart of Bur Dubai,
              we&apos;ve built our reputation on trust, market expertise, and an
              unwavering commitment to our clients&apos; success.
            </p>

            <p className="font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              From first-time buyers seeking their dream home to seasoned investors
              building a portfolio, we guide every client through Dubai&apos;s most
              prestigious developments — negotiating the best payment plans, securing
              prime units, and ensuring every transaction is seamless from enquiry
              to handover.
            </p>
          </div>
        </Reveal>

        {/* Signature */}
        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-col items-center gap-2">
            <p className="font-serif-display text-2xl font-light italic text-gold-bright">
              {contactInfo.contactPerson}
            </p>
            <p className="font-sans-body text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
              {contactInfo.role}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
