'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Award,
  CheckCircle2,
  MapPin,
  PackageCheck,
  Recycle,
  ShieldCheck,
  Sofa,
  Truck,
  Users,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import { getServicesByCategory } from '@/data/services';
import AnimatedCounter from '@/components/AnimatedCounter';
import FaqAccordion from '@/components/FaqAccordion';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import CtaBanner from '@/components/CtaBanner';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function HomeClient() {
  const { lang, t, isRtl } = useLanguage();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 600], [0, 110]);

  const scrapServices = getServicesByCategory('Scrap Buying');
  const usedServices = getServicesByCategory('Used Items Buying');

  const heroWhatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to sell scrap or used items in Dammam.`
  );

  const counterIcons = [Users, Truck, PackageCheck, MapPin];
  const whyIcons = [Recycle, WhatsAppIcon, ShieldCheck, Truck];

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <motion.div style={{ y: heroBgY }} className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img src="/images/gallery/hero-scrapyard.jpg" alt="" className="h-[115%] w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-teal-700/70" />
        </motion.div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-22">
          <div className="lg:col-span-7 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-navy-900/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-gold-400 backdrop-blur-xs"
            >
              <Award className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
              {t.hero.badge}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]"
            >
              {t.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-whatsapp px-6 py-4 text-sm font-extrabold text-navy-950 shadow-lg transition hover:bg-whatsapp-dark hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>{t.hero.primaryCta}</span>
              </motion.a>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-xs transition hover:border-teal-400 hover:bg-white/15"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border-2 border-teal-500/40 shadow-[0_20px_50px_rgba(14,143,157,0.28)] ring-1 ring-gold-400/20">
              <img
                src="/images/gallery/industrial-crane.jpg"
                alt="Industrial scrap handling in Dammam"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.counters.map((counter, idx) => {
            const Icon = counterIcons[idx] || ShieldCheck;
            return (
              <motion.div
                key={counter.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="rounded-2xl border border-slate-200 bg-surface p-6 text-center shadow-xs transition hover:border-teal-500/50 hover:shadow-md"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                  <AnimatedCounter target={counter.value} suffix={counter.suffix || ''} />
                </div>
                <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 sm:text-sm">
                  {counter.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-lg">
              <img
                src="/images/gallery/aerial-scrapyard.jpg"
                alt="Rana Scrap Buyer Dammam operations"
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isRtl ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-block rounded-full bg-teal-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-700">
              {t.home.aboutEyebrow}
            </span>
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.aboutTitle}</h2>
            <p className="text-base leading-relaxed text-slate-600">{t.home.aboutBody}</p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-600"
            >
              <span>{t.home.aboutBtn}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600">
                <Recycle className="h-4 w-4" aria-hidden="true" />
                {t.home.scrapEyebrow}
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.scrapTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{t.home.scrapDesc}</p>
            </div>
            <Link
              href="/services#scrap-buying"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-navy-900"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {scrapServices.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-surface transition hover:border-teal-500 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-navy-900">
                  <img
                    src={srv.image}
                    alt={srv.name[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-extrabold text-navy-900">{srv.name[lang]}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{srv.description[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="industrial-grid bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-600">
                <Sofa className="h-4 w-4" aria-hidden="true" />
                {t.home.usedEyebrow}
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.usedTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{t.home.usedDesc}</p>
            </div>
            <Link
              href="/services#used-items-buying"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-navy-900"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {usedServices.map((srv, idx) => (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-gold-500 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-navy-900">
                  <img
                    src={srv.image}
                    alt={srv.name[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-base font-extrabold text-navy-900">{srv.name[lang]}</h3>
                  <p className="mt-1 text-xs text-slate-600 line-clamp-2">{srv.description[lang]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400">{t.home.whyEyebrow}</span>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{t.home.whyTitle}</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.whyItems.map((item, idx) => {
              const Icon = whyIcons[idx] || CheckCircle2;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-2xl border border-navy-700 bg-navy-800/70 p-6 transition hover:border-teal-500/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600/25 text-gold-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">{t.home.processEyebrow}</span>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.processTitle}</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.home.processSteps.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative rounded-2xl border border-slate-200 bg-surface p-6 transition hover:border-teal-500/50 hover:shadow-md"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-sm font-extrabold text-gold-400">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600">{t.home.showcaseEyebrow}</span>
              <h2 className="mt-1 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.showcaseTitle}</h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{t.home.showcaseDesc}</p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-600"
            >
              <span>{t.home.showcaseBtn}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              '/images/services/copper-scrap.jpg',
              '/images/services/machinery-scrap.jpg',
              '/images/services/aluminium-scrap.jpg',
            ].map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
              >
                <img
                  src={src}
                  alt={`Industrial material showcase ${i + 1}`}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-xl object-cover transition-transform duration-500 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">{t.home.testimonialsEyebrow}</span>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.testimonialsTitle}</h2>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">{t.home.faqEyebrow}</span>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">{t.home.faqTitle}</h2>
          </div>

          <FaqAccordion faqs={t.home.faqs} />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
