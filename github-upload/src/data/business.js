export const BUSINESS_INFO = {
  name: 'Rana Scrap Buyer Dammam',
  location: 'Dammam, Saudi Arabia',
  phoneLocal: '0510464578',
  phoneInternational: '+966510464578',
  email: 'suruj3761@gmail.com',
  whatsappBase: 'https://wa.me/966510464578',
  logoPath: '/images/logo/rana-logo.jpg',
};

export function buildWhatsAppUrl(message) {
  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function getApiBaseUrl() {
  return (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
}
