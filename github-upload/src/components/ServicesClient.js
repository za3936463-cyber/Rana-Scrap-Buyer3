'use client';

import { CheckCircle2, ClipboardList, PackageCheck, Recycle, Sofa } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { SERVICE_CATEGORIES, getServicesByCategory } from '@/data/services';
import ServiceCard from '@/components/ServiceCard';
import FaqAccordion from '@/components/FaqAccordion';
import CtaBanner from '@/components/CtaBanner';

export default function ServicesClient() {
  const { lang, t } = useLanguage();

  const scrapCategory = SERVICE_CATEGORIES[0];
  const usedCategory = SERVICE_CATEGORIES[1];
  const scrapServices = getServicesByCategory('Scrap Buying');
  const usedServices = getServicesByCategory('Used Items Buying');

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/images/services/copper-scrap.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-teal-700/80" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-teal-500/40 bg-navy-900/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            {t.servicesPage.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{t.servicesPage.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{t.servicesPage.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#scrap-buying"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-500"
            >
              <Recycle className="h-4 w-4" aria-hidden="true" />
              <span>{scrapCategory.title[lang]} (8)</span>
            </a>
            <a
              href="#used-items-buying"
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
            >
              <Sofa className="h-4 w-4" aria-hidden="true" />
              <span>{usedCategory.title[lang]} (8)</span>
            </a>
          </div>
        </div>
      </section>

      <section id="scrap-buying" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600">
              <Recycle className="h-4 w-4" aria-hidden="true" />
              {t.home.scrapEyebrow}
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-navy-900">{scrapCategory.title[lang]}</h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">{scrapCategory.subtitle[lang]}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {scrapServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <section id="used-items-buying" className="scroll-mt-24 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 border-b border-slate-200 pb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-600">
              <Sofa className="h-4 w-4" aria-hidden="true" />
              {t.home.usedEyebrow}
            </span>
            <h2 className="mt-1 text-3xl font-extrabold text-navy-900">{usedCategory.title[lang]}</h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600">{usedCategory.subtitle[lang]}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {usedServices.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold text-navy-900">{t.servicesPage.infoSectionTitle}</h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.processSteps.map((step) => (
              <div key={step.step} className="rounded-2xl border border-slate-200 bg-surface p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-xs font-extrabold text-gold-400">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-navy-900">{step.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-surface p-7">
              <div className="flex items-center gap-3">
                <ClipboardList className="h-6 w-6 text-teal-600" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-navy-900">{t.servicesPage.provideTitle}</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {t.servicesPage.provideItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-surface p-7">
              <div className="flex items-center gap-3">
                <PackageCheck className="h-6 w-6 text-gold-600" aria-hidden="true" />
                <h3 className="text-xl font-extrabold text-navy-900">{t.servicesPage.quantityTitle}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.servicesPage.quantityBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-3xl font-extrabold text-navy-900">{t.home.faqTitle}</h2>
          <FaqAccordion faqs={t.home.faqs} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
