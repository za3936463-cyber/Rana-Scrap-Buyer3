import { SERVICE_CATEGORIES, SERVICES_BY_CATEGORY } from './CustomerInquiry.js';

export function sanitizeText(value, maxLength = 1000) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\0/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function validateInquiryPayload(body = {}) {
  if (body.website && String(body.website).trim() !== '') {
    return { ok: false, status: 400, message: 'Invalid submission detected.', errors: {} };
  }

  const sanitized = {
    fullName: sanitizeText(body.fullName, 100),
    phoneNumber: sanitizeText(body.phoneNumber, 25),
    serviceCategory: sanitizeText(body.serviceCategory, 50),
    specificService: sanitizeText(body.specificService, 80),
    itemDescription: sanitizeText(body.itemDescription, 1000),
    quantity: sanitizeText(body.quantity, 150),
    condition: sanitizeText(body.condition, 100),
    pickupLocation: sanitizeText(body.pickupLocation, 300),
    additionalMessage: sanitizeText(body.additionalMessage || '', 1000),
    language: ['en', 'ur', 'ar'].includes(body.language) ? body.language : 'en',
  };

  const errors = {};

  if (sanitized.fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const phoneDigits = sanitized.phoneNumber.replace(/\D/g, '');
  if (!/^[+\d\s()-]{7,25}$/.test(sanitized.phoneNumber) || phoneDigits.length < 7) {
    errors.phoneNumber = 'Please provide a valid phone number.';
  }

  if (!SERVICE_CATEGORIES.includes(sanitized.serviceCategory)) {
    errors.serviceCategory = 'Please select a valid service category.';
  } else {
    const validServices = SERVICES_BY_CATEGORY[sanitized.serviceCategory] || [];
    if (!validServices.includes(sanitized.specificService)) {
      errors.specificService = 'Please select a valid service for the chosen category.';
    }
  }

  if (sanitized.itemDescription.length < 5) {
    errors.itemDescription = 'Please describe the items (at least 5 characters).';
  }

  if (!sanitized.quantity) {
    errors.quantity = 'Please provide an approximate quantity.';
  }

  if (!sanitized.condition) {
    errors.condition = 'Please specify the item condition.';
  }

  if (sanitized.pickupLocation.length < 3) {
    errors.pickupLocation = 'Please provide a pickup location in Dammam.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      status: 400,
      message: 'Validation failed. Please check the highlighted fields.',
      errors,
    };
  }

  return { ok: true, data: sanitized };
}
