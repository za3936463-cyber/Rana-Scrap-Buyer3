'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '@/data/gallery';

export default function GalleryClient() {
  const { lang, t, isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const openLightbox = (index) => setLightboxIndex(index);

  const closeLightbox = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setLightboxIndex(null);
  };

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [lightboxIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setLightboxIndex(null);
    dialog.addEventListener('close', handleClose);

    let pressedOutside = false;
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        isRtl ? showNext() : showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        isRtl ? showPrev() : showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length, isRtl]);

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label="Gallery category filters"
      >
        {GALLERY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelectedCategory(cat.id);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                active
                  ? 'bg-navy-900 text-gold-400 shadow-md'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-500 hover:text-navy-900'
              }`}
            >
              {cat[lang]}
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-950 shadow-sm"
            >
              <button
                type="button"
                onClick={() => openLightbox(idx)}
                className="block w-full text-start focus-visible:outline-gold-500"
                aria-label={`${item.title[lang]} — open preview`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent p-4 opacity-95 transition-opacity group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <figcaption className="text-sm font-bold text-white">{item.title[lang]}</figcaption>
                      <p className="mt-0.5 text-xs text-slate-300 line-clamp-2">{item.caption[lang]}</p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500 text-navy-950 shadow-xs transition group-hover:scale-110">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="m-auto max-h-[92vh] w-[94vw] max-w-5xl rounded-3xl border border-teal-500/30 bg-navy-950 p-0 text-white shadow-2xl"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-navy-800 px-5 py-3.5">
              <div>
                <h1 id="lightbox-title" className="text-base font-extrabold text-white sm:text-lg">
                  {activeItem.title[lang]}
                </h1>
                <p className="text-xs text-slate-400">
                  {lightboxIndex + 1} {t.galleryPage.imageOf} {filteredItems.length}
                </p>
              </div>
              <button
                type="button"
                autofocus
                onClick={closeLightbox}
                aria-label={t.galleryPage.closeLightbox}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-700 bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center bg-black/50 p-3 sm:p-6">
              <img
                src={activeItem.src}
                alt={activeItem.title[lang]}
                className="max-h-[65vh] w-auto rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label={t.galleryPage.prevImage}
                className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900/90 text-white border border-white/20 shadow-lg hover:bg-gold-500 hover:text-navy-950"
              >
                {isRtl ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label={t.galleryPage.nextImage}
                className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900/90 text-white border border-white/20 shadow-lg hover:bg-gold-500 hover:text-navy-950"
              >
                {isRtl ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </button>
            </div>

            <div className="border-t border-navy-800 px-5 py-3.5 text-sm text-slate-300">
              {activeItem.caption[lang]}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
