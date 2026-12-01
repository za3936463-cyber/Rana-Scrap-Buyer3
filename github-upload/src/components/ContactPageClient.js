'use client';

import { MapPin, Clock, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import ContactForm from '@/components/ContactForm';
import CtaBanner from '@/components/CtaBanner';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function ContactPageClient() {
  const { t } = useLanguage();

  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to inquire about selling scrap or used items in Dammam.`
  );

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/images/gallery/hero-scrapyard.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-teal-700/75" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-teal-500/40 bg-navy-900/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            {t.contactPage.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{t.contactPage.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{t.contactPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
              <h2 className="text-2xl font-extrabold text-navy-900">{t.contactPage.infoTitle}</h2>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contactPage.locationLabel}
                    </span>
                    <span className="text-base font-bold text-navy-900">{BUSINESS_INFO.location}</span>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contactPage.phoneLabel}
                    </span>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneInternational}`}
                      dir="ltr"
                      className="text-base font-extrabold text-navy-900 hover:text-teal-600"
                    >
                      {BUSINESS_INFO.phoneLocal} ({BUSINESS_INFO.phoneInternational})
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      dir="ltr"
                      className="text-base font-extrabold text-navy-900 hover:text-orange-600"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.contactPage.whatsappLabel}
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="text-base font-extrabold text-emerald-700 hover:underline"
                    >
                      +966510464578
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-sm font-medium text-slate-600">{t.contactPage.hoursNote}</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-md">
              <h3 className="mb-2 text-base font-extrabold text-navy-900">{t.contactPage.mapTitle}</h3>
              <p className="mb-3 text-xs text-slate-500">{t.contactPage.mapNote}</p>
              <div className="aspect-[16/11] w-full overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  title="Dammam, Saudi Arabia general location map"
                  src="https://www.google.com/maps?q=Dammam,Saudi+Arabia&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
