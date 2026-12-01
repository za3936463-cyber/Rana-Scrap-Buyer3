'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function CtaBanner() {
  const { t } = useLanguage();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to sell scrap or used items in Dammam.`
  );

  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/images/gallery/hero-scrapyard.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-teal-700/80" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.home.ctaTitle}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{t.home.ctaDesc}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow-lg transition hover:bg-whatsapp-dark hover:text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>{t.home.ctaWhatsapp}</span>
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow-lg transition hover:bg-gold-400"
          >
            <FileText className="h-5 w-5" aria-hidden="true" />
            <span>{t.home.ctaContact}</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
