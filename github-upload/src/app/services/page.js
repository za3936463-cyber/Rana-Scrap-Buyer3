import ServicesClient from '@/components/ServicesClient';

export const metadata = {
  title: 'Services — 16 Scrap & Used Items Buying Categories',
  description:
    'Explore all 16 buying services in Dammam: Metal, Copper, Aluminium, Battery, Construction, Office, Machinery, Cables, Home & Office Furniture, Old AC, Fridges, Electronics, Kitchen Appliances, Washing Machines, and Sofas.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
