import GalleryPageClient from '@/components/GalleryPageClient';

export const metadata = {
  title: 'Gallery',
  description:
    'Browse photographs of metal scrap, copper, aluminium, machinery, construction scrap, furniture, air conditioners, fridges, and appliances handled by Rana Scrap Buyer Dammam.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
