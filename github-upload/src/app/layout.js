import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CustomCursor from '@/components/CustomCursor';
import PageTransition from '@/components/PageTransition';
import { BUSINESS_INFO } from '@/data/business';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ranascrapbuyerdammam.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Rana Scrap Buyer Dammam | Scrap & Used Items Buying in Dammam',
    template: '%s | Rana Scrap Buyer Dammam',
  },
  description:
    'Rana Scrap Buyer Dammam buys metal scrap, copper scrap, aluminium scrap, machinery, construction scrap, used furniture, old ACs, fridges, and appliances in Dammam, Saudi Arabia.',
  keywords: [
    'Scrap Buyer in Dammam',
    'Scrap Buying Dammam',
    'Copper Scrap Buyer Dammam',
    'Metal Scrap Buyer Dammam',
    'Used Furniture Buyer Dammam',
    'Used Appliances Buyer Dammam',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_SA',
    url: siteUrl,
    siteName: BUSINESS_INFO.name,
    title: 'Rana Scrap Buyer Dammam | Scrap & Used Items Buying in Dammam',
    description:
      'Direct buyer for scrap metals, copper, aluminium, machinery, used furniture, and appliances in Dammam, Saudi Arabia.',
    images: [
      {
        url: BUSINESS_INFO.logoPath,
        width: 800,
        height: 600,
        alt: BUSINESS_INFO.name,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_INFO.name,
    image: `${siteUrl}${BUSINESS_INFO.logoPath}`,
    telephone: BUSINESS_INFO.phoneInternational,
    email: BUSINESS_INFO.email,
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dammam',
      addressCountry: 'SA',
    },
    areaServed: {
      '@type': 'City',
      name: 'Dammam',
    },
  };

  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen flex flex-col font-sans bg-white text-navy-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <CustomCursor />
          <Navbar />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
