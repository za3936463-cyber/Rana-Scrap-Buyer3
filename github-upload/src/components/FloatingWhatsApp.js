'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function FloatingWhatsApp() {
  const { t, isRtl } = useLanguage();
  const [open, setOpen] = useState(true);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to sell scrap or used items in Dammam.`
  );

  return (
    <div
      className={`fixed bottom-5 z-40 flex flex-col items-center gap-3 ${
        isRtl ? 'left-5' : 'right-5'
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            transition={{ duration: 0.22 }}
            className="flex flex-col items-center gap-3"
          >
            <motion.a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.nav.whatsappCta} (${BUSINESS_INFO.phoneInternational})`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              title={`WhatsApp: ${BUSINESS_INFO.phoneInternational}`}
              className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:bg-[#1da851]"
            >
              <span
                className="whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
                aria-hidden="true"
              />
              <WhatsAppIcon className="relative h-6 w-6" />
            </motion.a>

            <motion.a
              href={`tel:${BUSINESS_INFO.phoneInternational}`}
              aria-label={`Call ${BUSINESS_INFO.phoneLocal}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              title={`Call: ${BUSINESS_INFO.phoneLocal}`}
              className="flex h-13 w-13 items-center justify-center rounded-full bg-[#059669] text-white shadow-xl transition hover:bg-[#047857]"
            >
              <Phone className="h-6 w-6" aria-hidden="true" />
            </motion.a>

            <motion.a
              href={`mailto:${BUSINESS_INFO.email}`}
              aria-label={`Email ${BUSINESS_INFO.email}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              title={`Email: ${BUSINESS_INFO.email}`}
              className="flex h-13 w-13 items-center justify-center rounded-full bg-[#F97316] text-white shadow-xl transition hover:bg-[#ea580c]"
            >
              <Mail className="h-6 w-6" aria-hidden="true" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl transition hover:bg-[#1d4ed8]"
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </motion.button>
    </div>
  );
}
