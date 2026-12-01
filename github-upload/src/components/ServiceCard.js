'use client';

import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function ServiceCard({ service, index = 0 }) {
  const { lang, t } = useLanguage();

  const serviceTitle = service.name[lang];
  const whatsappMessage = `Hello ${BUSINESS_INFO.name}, I would like to inquire about selling: ${service.name.en} (${serviceTitle}) in Dammam.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -5 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:border-teal-500/60 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
        <img
          src={service.image}
          alt={serviceTitle}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
        <span className="absolute bottom-3 start-3 rounded-full bg-navy-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-400 backdrop-blur-xs border border-teal-500/30">
          {service.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold text-navy-900">{serviceTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description[lang]}</p>

        <div className="mt-4 rounded-xl bg-surface p-3.5">
          <span className="block text-xs font-bold uppercase tracking-wider text-teal-700">
            {t.servicesPage.examplesLabel}
          </span>
          <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
            {service.examples[lang].map((item) => (
              <li key={item} className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500">{service.inquiryNote[lang]}</p>

        <div className="mt-auto pt-5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-whatsapp hover:text-navy-950"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp group-hover:text-current" />
            <span>
              {t.servicesPage.inquireBtn} — {serviceTitle}
            </span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
