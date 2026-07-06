'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize, BedDouble, CalendarClock } from 'lucide-react';
import { TiltCard } from '@/components/animations/TiltCard';
import { CountUp } from '@/components/animations/CountUp';
import { Reveal } from '@/components/animations/Reveal';
import { developments, contactInfo, type Development } from '@/lib/content';

function DevelopmentTile({ dev, index }: { dev: Development; index: number }) {
  const isEmerald = dev.accent === 'emerald';
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
    `Hello ${contactInfo.contactPerson}, I'm interested in ${dev.name} (${dev.developer}). Could you share more details?`
  )}`;

  return (
    <Reveal delay={index * 0.1}>
      <div className="group perspective-1000">
        <TiltCard className="h-full" maxTilt={6}>
          <div className="relative h-full overflow-hidden rounded-sm border border-border bg-charcoal-light shadow-card-lift transition-shadow duration-500 group-hover:shadow-gold-glow">
            {/* Image */}
            <div className="relative h-72 overflow-hidden sm:h-80">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${dev.image})` }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, hsl(240 10% 3.5% / 0.2) 0%, hsl(240 10% 3.5% / 0.6) 60%, hsl(240 10% 5.5%) 100%)',
                }}
              />
              {/* Developer badge */}
              <div className="absolute left-5 top-5">
                <span
                  className={`inline-block rounded-sm border px-3 py-1 font-sans-body text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-md ${
                    isEmerald
                      ? 'border-emerald-jewel/40 bg-emerald-jewel/10 text-emerald-jewel'
                      : 'border-gold/40 bg-gold/10 text-gold-bright'
                  }`}
                >
                  {dev.developer}
                </span>
              </div>
              {/* Index number */}
              <div className="absolute right-5 top-4 font-serif-display text-5xl font-light text-white/10">
                0{index + 1}
              </div>
            </div>

            {/* Content */}
            <div className="relative p-6 sm:p-8" style={{ transform: 'translateZ(40px)' }}>
              <h3 className="font-serif-display text-2xl font-medium text-foreground sm:text-3xl">
                {dev.name}
              </h3>
              <p className="mt-2 font-sans-body text-sm font-light text-muted-foreground">
                {dev.tagline}
              </p>

              {/* Specs grid */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5">
                <div className="flex items-center gap-2">
                  <Maximize className="h-4 w-4 text-gold/70" />
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Unit Size
                    </p>
                    <p className="font-sans-body text-xs font-light text-foreground">
                      {dev.unitSize}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <BedDouble className="h-4 w-4 text-gold/70" />
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Bedrooms
                    </p>
                    <p className="font-sans-body text-xs font-light text-foreground">
                      {dev.bedrooms}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-gold/70" />
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Payment Plan
                    </p>
                    <p className="font-sans-body text-xs font-light text-foreground">
                      {dev.paymentPlan}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="font-sans-body text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    Starting From
                  </p>
                  <p className="font-serif-display text-lg font-medium text-gold-bright">
                    AED <CountUp end={dev.startingPrice} duration={2.5} />
                  </p>
                </div>
              </div>

              {/* CTA */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta mt-6 flex items-center justify-between"
              >
                <span className="font-sans-body text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors group-hover/cta:text-gold-bright">
                  Enquire Now
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover/cta:border-gold group-hover/cta:bg-gold/10">
                  <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </TiltCard>
      </div>
    </Reveal>
  );
}

export function FeaturedDevelopments() {
  return (
    <section id="developments" className="relative py-24 sm:py-32">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="font-sans-body text-[11px] font-light uppercase tracking-[0.4em] text-gold/80">
              The Portfolio
            </span>
            <div className="mt-4 h-px w-16 gold-line" />
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              Featured Developments
            </h2>
            <p className="mt-5 max-w-2xl font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              Hand-selected residences from Dubai's most prestigious developers.
              Each project offers flexible payment plans and exceptional investment potential.
            </p>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:gap-8">
          {developments.map((dev, i) => (
            <DevelopmentTile key={dev.id} dev={dev} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
