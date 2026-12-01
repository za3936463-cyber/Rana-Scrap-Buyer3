'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Check, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ur', label: 'اردو', short: 'اردو' },
  { code: 'ar', label: 'العربية', short: 'عربي' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onPointerDown = (e) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [langMenuOpen]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/contact', label: t.nav.contact },
  ];

  const currentLang = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to inquire about selling scrap or used items in Dammam.`
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 shadow-lg backdrop-blur-md border-b border-slate-200/90'
          : 'bg-surface/90 backdrop-blur-sm border-b border-slate-200'
      }`}
    >
      <div
        className="h-1 w-full bg-gradient-to-r from-navy-900 via-teal-600 to-gold-500"
        aria-hidden="true"
      />

      <a
        href="#main-content"
        className="skip-link visually-hidden focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[60] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:font-bold focus:text-navy-950"
      >
        {t.nav.skipToContent}
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-gold-500"
          aria-label={BUSINESS_INFO.name}
        >
          <img
            src={BUSINESS_INFO.logoPath}
            alt={BUSINESS_INFO.name}
            className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-3 xl:gap-5 rounded-2xl border border-slate-200/80 bg-white/90 px-3 py-1.5 shadow-xs"
        >
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-xl px-4 py-2 text-sm font-bold tracking-wide transition-all ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-teal-100/60 hover:text-navy-900'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-gold-400"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div ref={langDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={t.footer.language}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-3 py-2 text-xs font-bold text-navy-900 transition hover:border-teal-500 hover:bg-white"
            >
              <Globe className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>{currentLang.short}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute end-0 mt-2 w-40 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl z-50"
                >
                  {LANGUAGES.map((item) => {
                    const selected = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          setLang(item.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                          selected
                            ? 'bg-navy-900 text-white'
                            : 'text-slate-700 hover:bg-surface hover:text-navy-900'
                        }`}
                      >
                        <span>{item.label}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-gold-400" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-xs font-extrabold text-navy-950 shadow-sm transition hover:bg-whatsapp-dark hover:text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t.nav.whatsappCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`block rounded-xl px-4 py-3 text-base font-semibold ${
                      active
                        ? 'bg-teal-100 text-navy-900'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3.5 text-sm font-extrabold text-navy-950"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.nav.whatsappCta}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
