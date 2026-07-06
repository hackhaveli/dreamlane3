'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { contactInfo } from '@/lib/content';

export function FloatingWhatsApp() {
  const reduceMotion = useReducedMotion();
  const whatsappLink = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
    `Hello ${contactInfo.contactPerson}, I'd like to know more about Dream Lane Properties.`
  )}`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: reduceMotion ? 1 : 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="animate-pulse-gold fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-gold-bright bg-gold/15 backdrop-blur-md sm:h-16 sm:w-16"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 text-gold-bright sm:h-7 sm:w-7" />
    </motion.a>
  );
}
