'use client';

import { motion } from 'framer-motion';
import { CountUp } from '@/components/animations/CountUp';
import { Reveal } from '@/components/animations/Reveal';
import { investStats } from '@/lib/content';

// Thin gold line illustrations — custom SVG icons, not generic flat icons
function LineIcon({ index }: { index: number }) {
  const stroke = 'hsl(43 74% 66%)';
  const common = {
    fill: 'none',
    stroke,
    strokeWidth: 1.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
      {index === 0 && (
        // Zero tax — coin with slash
        <g {...common}>
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="32" r="14" opacity="0.5" />
          <path d="M 22 32 L 42 32" />
          <path d="M 32 22 L 32 42" opacity="0.3" />
        </g>
      )}
      {index === 1 && (
        // ROI — upward trend line with bars
        <g {...common}>
          <path d="M 12 48 L 12 38 L 20 38 L 20 48" />
          <path d="M 26 48 L 26 30 L 34 30 L 34 48" />
          <path d="M 40 48 L 40 22 L 48 22 L 48 48" />
          <path d="M 14 28 L 28 20 L 42 14 L 52 8" stroke="hsl(160 55% 52%)" />
          <circle cx="52" cy="8" r="2" fill="hsl(160 55% 52%)" stroke="none" />
        </g>
      )}
      {index === 2 && (
        // Safety — shield
        <g {...common}>
          <path d="M 32 10 L 50 18 L 50 34 C 50 44 42 52 32 56 C 22 52 14 44 14 34 L 14 18 Z" />
          <path d="M 24 32 L 30 38 L 42 24" />
        </g>
      )}
      {index === 3 && (
        // Ownership — key
        <g {...common}>
          <circle cx="22" cy="32" r="10" />
          <circle cx="22" cy="32" r="3" />
          <path d="M 32 32 L 52 32" />
          <path d="M 46 32 L 46 38" />
          <path d="M 50 32 L 50 36" />
        </g>
      )}
    </svg>
  );
}

export function WhyInvest() {
  return (
    <section id="why-invest" className="relative overflow-hidden py-24 sm:py-32">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 20% 50%, hsl(160 55% 42% / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, hsl(43 74% 66% / 0.06) 0%, transparent 50%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="font-sans-body text-[11px] font-light uppercase tracking-[0.4em] text-gold/80">
              The Advantage
            </span>
            <div className="mt-4 h-px w-16 gold-line" />
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              Why Invest in Dubai
            </h2>
            <p className="mt-5 max-w-2xl font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              Dubai offers a rare convergence of tax efficiency, high yields, and
              world-class safety — making it one of the most compelling real estate
              markets on the planet.
            </p>
          </div>
        </Reveal>

        {/* Stats */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {investStats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="group relative h-full bg-charcoal-light p-8 transition-colors duration-500 hover:bg-charcoal">
                {/* Icon */}
                <div className="mb-6 transition-transform duration-500 group-hover:scale-110">
                  <LineIcon index={i} />
                </div>

                {/* Number */}
                <div className="font-serif-display text-4xl font-light text-foreground sm:text-5xl">
                  {stat.value === 0 ? (
                    <span className="text-gold-bright">Zero</span>
                  ) : (
                    <CountUp
                      end={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      duration={2.5}
                      className="text-gold-bright"
                    />
                  )}
                </div>

                {/* Label */}
                <h3 className="mt-3 font-sans-body text-sm font-medium uppercase tracking-[0.15em] text-foreground">
                  {stat.label}
                </h3>

                {/* Gold underline that draws in */}
                <motion.div
                  className="mt-4 h-px w-0 bg-gold"
                  whileInView={{ width: '40px' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                />

                {/* Description */}
                <p className="mt-4 font-sans-body text-xs font-light leading-relaxed text-muted-foreground">
                  {stat.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
