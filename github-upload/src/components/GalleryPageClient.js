'use client';

import { useLanguage } from '@/context/LanguageContext';
import GalleryClient from '@/components/GalleryClient';
import CtaBanner from '@/components/CtaBanner';

export default function GalleryPageClient() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/images/services/machinery-scrap.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-teal-700/75" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-teal-500/40 bg-navy-900/80 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold-400">
            {t.galleryPage.eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{t.galleryPage.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">{t.galleryPage.subtitle}</p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
