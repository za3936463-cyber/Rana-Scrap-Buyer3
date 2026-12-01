'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, Pause, Play, Quote, Star } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function TestimonialCarousel() {
  const { t, isRtl } = useLanguage();
  const items = t.home.testimonials;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);
  const current = items[active] || items[0];

  return (
    <div className="space-y-8">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((person, idx) => {
          const isSelected = active === idx;
          return (
            <motion.button
              key={person.name}
              type="button"
              onClick={() => setActive(idx)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              aria-current={isSelected ? 'true' : undefined}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-start transition ${
                isSelected
                  ? 'border-teal-600 bg-navy-900 text-white shadow-lg'
                  : 'border-slate-200 bg-surface text-navy-900 hover:border-teal-500/60 hover:bg-white'
              }`}
            >
              <div
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-sm ring-2 ring-gold-400/70"
                style={{ backgroundColor: person.color }}
                aria-hidden="true"
              >
                {person.avatar}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold sm:text-sm">{person.name}</p>
                <p className={`truncate text-[11px] ${isSelected ? 'text-gold-400' : 'text-slate-500'}`}>
                  {person.location}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="relative mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-10">
        <Quote className="mb-4 h-9 w-9 text-teal-600/30" aria-hidden="true" />

        <div className="min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active}-${current.name}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-gold-500" aria-label={`${current.rating} out of 5 stars`}>
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-700">
                  {current.service}
                </span>
              </div>

              <p className="text-lg font-medium leading-relaxed text-navy-900 sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-2">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-base font-extrabold text-white shadow-md ring-2 ring-gold-500"
                  style={{ backgroundColor: current.color }}
                  aria-hidden="true"
                >
                  {current.avatar}
                </div>
                <div>
                  <p className="text-base font-extrabold text-navy-900">{current.name}</p>
                  <p className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    <span>{current.location}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Review ${idx + 1}: ${item.name}`}
                aria-current={active === idx ? 'true' : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  active === idx ? 'w-8 bg-teal-600' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play carousel' : 'Pause carousel'}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-navy-900 hover:bg-surface"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-surface"
            >
              {isRtl ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-surface"
            >
              {isRtl ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
