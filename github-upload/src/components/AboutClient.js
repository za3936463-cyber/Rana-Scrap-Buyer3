'use client';

import { motion } from 'motion/react';
import { CheckCircle2, Compass, Eye, Recycle, Sofa, ClipboardCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO } from '@/data/business';
import CtaBanner from '@/components/CtaBanner';

export default function AboutClient() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/images/gallery/industrial-crane.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-teal-700/75" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-teal-500/40 bg-navy-900/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            {t.about.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{t.about.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl font-extrabold text-navy-900">{t.about.introTitle}</h2>
            <p className="text-base leading-relaxed text-slate-600">{t.about.introP1}</p>
            <p className="text-base leading-relaxed text-slate-600">{t.about.introP2}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
              <div className="sm:col-span-3 overflow-hidden rounded-3xl border border-slate-200 bg-surface p-2 shadow-lg">
                <img
                  src="/images/gallery/aerial-scrapyard.jpg"
                  alt="Scrap yard operations in Dammam"
                  loading="lazy"
                  className="h-full min-h-[260px] w-full rounded-2xl object-cover"
                />
              </div>
              <div className="sm:col-span-2 overflow-hidden rounded-3xl border border-teal-500/30 bg-surface p-2 shadow-lg">
                <img
                  src="/images/about/founder.jpg"
                  alt={BUSINESS_INFO.name}
                  loading="lazy"
                  className="h-full min-h-[260px] w-full rounded-2xl object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
              <Recycle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-navy-900">{t.about.scrapExplainTitle}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.about.scrapExplainBody}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-600">
              <Sofa className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold text-navy-900">{t.about.usedExplainTitle}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.about.usedExplainBody}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-navy-700 bg-navy-800/70 p-8">
            <div className="flex items-center gap-3 text-gold-400">
              <Compass className="h-6 w-6" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold text-white">{t.about.missionTitle}</h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-200">{t.about.missionBody}</p>
          </div>

          <div className="rounded-3xl border border-navy-700 bg-navy-800/70 p-8">
            <div className="flex items-center gap-3 text-teal-400">
              <Eye className="h-6 w-6" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold text-white">{t.about.visionTitle}</h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-200">{t.about.visionBody}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-surface p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-navy-900">{t.about.whyTitle}</h2>
            <ul className="mt-5 space-y-3">
              {t.about.whyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-surface p-7 sm:p-8">
            <div className="flex items-center gap-3">
              <ClipboardCheck className="h-6 w-6 text-teal-600" aria-hidden="true" />
              <h2 className="text-2xl font-extrabold text-navy-900">{t.about.quoteTitle}</h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{t.about.quoteBody}</p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
