'use client';

import { MapPin, Phone, MessageCircle, Mail, User, Building2 } from 'lucide-react';
import { Reveal } from '@/components/animations/Reveal';
import { Magnetic } from '@/components/animations/Magnetic';
import { contactInfo } from '@/lib/content';

export function Contact() {
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
    `Hello ${contactInfo.contactPerson}, I'd like to discuss a property in Dubai.`
  )}`;

  // Dark-styled Google Maps embed via CSS filter
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    contactInfo.mapQuery
  )}&output=embed`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <span className="font-sans-body text-[11px] font-light uppercase tracking-[0.4em] text-gold/80">
              Get in Touch
            </span>
            <div className="mt-4 h-px w-16 gold-line" />
            <h2 className="mt-6 font-serif-display text-4xl font-light leading-tight text-foreground sm:text-5xl md:text-6xl">
              Begin Your Journey
            </h2>
            <p className="mt-5 max-w-2xl font-sans-body text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
              Reach out today for a private consultation. We respond within the hour
              during business days.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left — contact details */}
          <Reveal>
            <div className="flex h-full flex-col justify-between gap-8 rounded-sm border border-border bg-charcoal-light p-8 sm:p-10">
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-foreground">
                  {contactInfo.company}
                </h3>
                <p className="mt-2 font-sans-body text-sm font-light italic text-gold/80">
                  {contactInfo.tagline}
                </p>
              </div>

              <div className="space-y-5">
                {/* Contact person */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                    <User className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Your Advisor
                    </p>
                    <p className="font-sans-body text-sm font-light text-foreground">
                      {contactInfo.contactPerson}
                    </p>
                    <p className="font-sans-body text-xs font-light text-muted-foreground">
                      {contactInfo.role}
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                    <Building2 className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Office
                    </p>
                    <p className="font-sans-body text-sm font-light leading-relaxed text-foreground">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <a href={`tel:${contactInfo.phone}`} className="group flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 transition-colors group-hover:border-gold group-hover:bg-gold/10">
                    <Phone className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Call Direct
                    </p>
                    <p className="font-sans-body text-sm font-light text-foreground transition-colors group-hover:text-gold-bright">
                      {contactInfo.phoneDisplay}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a href={`mailto:${contactInfo.email}`} className="group flex items-start gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/5 transition-colors group-hover:border-gold group-hover:bg-gold/10">
                    <Mail className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <p className="font-sans-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Email
                    </p>
                    <p className="font-sans-body text-sm font-light text-foreground transition-colors group-hover:text-gold-bright">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Magnetic href={whatsappLink} strength={0.4} className="w-full sm:w-auto">
                  <div className="animate-pulse-gold flex w-full items-center justify-center gap-3 rounded-sm border border-gold-bright bg-gold/10 px-6 py-4 font-sans-body text-xs font-medium uppercase tracking-[0.2em] text-gold-bright transition-colors hover:bg-gold/20 sm:w-auto">
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </div>
                </Magnetic>
                <Magnetic href={`tel:${contactInfo.phone}`} strength={0.4} className="w-full sm:w-auto">
                  <div className="flex w-full items-center justify-center gap-3 rounded-sm border border-border bg-white/5 px-6 py-4 font-sans-body text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors hover:border-gold/40 hover:bg-white/10 sm:w-auto">
                    <Phone className="h-4 w-4 text-gold" />
                    Call Now
                  </div>
                </Magnetic>
              </div>
            </div>
          </Reveal>

          {/* Right — dark-styled map */}
          <Reveal delay={0.15}>
            <div className="relative h-full min-h-[400px] overflow-hidden rounded-sm border border-border">
              <div
                className="absolute inset-0"
                style={{
                  filter: 'invert(0.92) hue-rotate(180deg) brightness(0.85) contrast(0.9) saturate(0.4)',
                }}
              >
                <iframe
                  src={mapSrc}
                  className="h-full w-full"
                  style={{ border: 0, minHeight: '400px' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Dream Lane Properties Office Location"
                />
              </div>
              {/* Gold tint overlay to match theme */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, hsl(43 74% 66% / 0.05) 0%, transparent 50%, hsl(240 10% 3.5% / 0.3) 100%)',
                }}
              />
              {/* Map pin badge */}
              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-sm border border-gold/30 bg-charcoal/80 px-4 py-2 backdrop-blur-md">
                <MapPin className="h-4 w-4 text-gold" />
                <span className="font-sans-body text-[10px] uppercase tracking-[0.2em] text-foreground">
                  Al Mankhool, Bur Dubai
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
