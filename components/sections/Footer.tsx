'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { Magnetic } from '@/components/animations/Magnetic';
import { contactInfo } from '@/lib/content';

export function Footer() {
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}`;

  return (
    <footer className="relative border-t border-border bg-charcoal py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div>
            <h3 className="font-serif-display text-2xl font-light text-foreground">
              Dream Lane <span className="gold-gradient-text font-medium italic">Properties</span>
            </h3>
            <p className="mt-1 font-sans-body text-xs font-light italic text-gold/70">
              {contactInfo.tagline}
            </p>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#developments" className="group relative font-sans-body text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              Developments
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#why-invest" className="group relative font-sans-body text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              Why Dubai
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#about" className="group relative font-sans-body text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              About
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
            <a href="#contact" className="group relative font-sans-body text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground">
              Contact
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          </nav>

          {/* Contact mini */}
          <div className="flex gap-3">
            <Magnetic href={whatsappLink} strength={0.3}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 transition-colors hover:border-gold hover:bg-gold/10">
                <MessageCircle className="h-4 w-4 text-gold" />
              </div>
            </Magnetic>
            <Magnetic href={`tel:${contactInfo.phone}`} strength={0.3}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 transition-colors hover:border-gold hover:bg-gold/10">
                <Phone className="h-4 w-4 text-gold" />
              </div>
            </Magnetic>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="font-sans-body text-[10px] font-light text-muted-foreground">
            &copy; {new Date().getFullYear()} {contactInfo.company}. All rights reserved.
          </p>
          <p className="font-sans-body text-[10px] font-light text-muted-foreground">
            {contactInfo.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
