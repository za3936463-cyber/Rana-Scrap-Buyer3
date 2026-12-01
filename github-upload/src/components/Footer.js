'use client';

import Link from 'next/link';
import { MapPin, Globe, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl } from '@/data/business';
import { SERVICE_CATEGORIES } from '@/data/services';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'اردو' },
  { code: 'ar', label: 'العربية' },
];

export default function Footer() {
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/contact', label: t.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to inquire about selling scrap or used items in Dammam.`
  );

  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center rounded-xl bg-surface p-2.5 shadow-sm">
              <img
                src={BUSINESS_INFO.logoPath}
                alt={BUSINESS_INFO.name}
                className="h-12 w-auto object-contain mix-blend-multiply"
              />
            </Link>
            <h2 className="text-lg font-extrabold text-white">{BUSINESS_INFO.name}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{t.footer.intro}</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold-400">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-300 transition hover:text-gold-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gold-400">
              {t.footer.categories}
            </h3>
            <ul className="space-y-3">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/services#${cat.id}`}
                    className="block rounded-lg border border-navy-800 bg-navy-900/70 p-3 transition hover:border-teal-500"
                  >
                    <span className="block text-sm font-bold text-white">{cat.title[lang]}</span>
                    <span className="mt-1 block text-xs text-slate-400 line-clamp-2">
                      {cat.subtitle[lang]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li>
                <a
                  href={`tel:${BUSINESS_INFO.phoneInternational}`}
                  className="flex items-center gap-2.5 text-slate-200 transition hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <span dir="ltr">{BUSINESS_INFO.phoneLocal}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-2.5 text-slate-200 transition hover:text-gold-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                  <span dir="ltr">{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-xs font-extrabold text-navy-950 transition hover:bg-whatsapp-dark hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span dir="ltr">+966510464578</span>
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {t.footer.language}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-pressed={lang === item.code}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                      lang === item.code
                        ? 'bg-gold-500 text-navy-950'
                        : 'border border-navy-700 bg-navy-900 text-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
