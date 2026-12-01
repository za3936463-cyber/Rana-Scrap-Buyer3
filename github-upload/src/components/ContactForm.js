'use client';

import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Check, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, buildWhatsAppUrl, getApiBaseUrl } from '@/data/business';
import { SERVICE_CATEGORIES, getServicesByCategory } from '@/data/services';
import WhatsAppIcon from '@/components/WhatsAppIcon';

const INITIAL_FORM = {
  fullName: '',
  phoneNumber: '',
  serviceCategory: 'Scrap Buying',
  specificService: 'Metal Scrap',
  itemDescription: '',
  quantity: '',
  condition: '',
  pickupLocation: '',
  additionalMessage: '',
  website: '',
};

export default function ContactForm() {
  const { lang, t } = useLanguage();
  const f = t.contactPage.fields;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [savedRecord, setSavedRecord] = useState(null);
  const [preparedMessage, setPreparedMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);

  const availableServices = getServicesByCategory(form.serviceCategory);

  const buildFormattedMessage = (data) => {
    const lines = [
      `*New Inquiry — ${BUSINESS_INFO.name}*`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phoneNumber}`,
      `Category: ${data.serviceCategory}`,
      `Service: ${data.specificService}`,
      `Description: ${data.itemDescription}`,
      `Approx. Quantity: ${data.quantity}`,
      `Condition: ${data.condition}`,
      `Pickup Location: ${data.pickupLocation}`,
    ];
    if (data.additionalMessage) {
      lines.push(`Additional Note: ${data.additionalMessage}`);
    }
    return lines.join('\n');
  };

  const validateField = (name, value) => {
    const trimmed = String(value || '').trim();
    switch (name) {
      case 'fullName':
        return trimmed.length >= 2 ? '' : 'Please enter at least 2 characters.';
      case 'phoneNumber': {
        const digits = trimmed.replace(/\D/g, '');
        return /^[+\d\s()-]{7,25}$/.test(trimmed) && digits.length >= 7
          ? ''
          : 'Please enter a valid phone number.';
      }
      case 'serviceCategory':
        return trimmed ? '' : 'Please select a service category.';
      case 'specificService':
        return trimmed ? '' : 'Please select a specific service.';
      case 'itemDescription':
        return trimmed.length >= 5 ? '' : 'Please describe your items (at least 5 characters).';
      case 'quantity':
        return trimmed.length >= 1 ? '' : 'Please enter an approximate quantity.';
      case 'condition':
        return trimmed.length >= 1 ? '' : 'Please select the item condition.';
      case 'pickupLocation':
        return trimmed.length >= 3 ? '' : 'Please enter your pickup area in Dammam.';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'serviceCategory') {
      const nextServices = getServicesByCategory(value);
      setForm((prev) => ({
        ...prev,
        serviceCategory: value,
        specificService: nextServices[0]?.name.en || '',
      }));
      setErrors((prev) => ({ ...prev, serviceCategory: '', specificService: '' }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'additionalMessage' || name === 'website') return;
    const msg = validateField(name, value);
    if (msg) {
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSavedRecord(null);

    const requiredFields = [
      'fullName',
      'phoneNumber',
      'serviceCategory',
      'specificService',
      'itemDescription',
      'quantity',
      'condition',
      'pickupLocation',
    ];

    const nextErrors = {};
    for (const field of requiredFields) {
      const msg = validateField(field, form[field]);
      if (msg) nextErrors[field] = msg;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalidName = requiredFields.find((field) => nextErrors[field]);
      const el = formRef.current?.querySelector(`[name="${firstInvalidName}"]`);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setSubmitting(true);
    const whatsappText = buildFormattedMessage(form);
    setPreparedMessage(whatsappText);

    try {
      const res = await fetch(`${getApiBaseUrl()}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, language: lang }),
      });

      const payload = await res.json();

      if (!res.ok || !payload.success) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setServerError(payload.message || t.contactPage.errorBanner);
        return;
      }

      setSavedRecord(payload.data);
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setServerError(`${t.contactPage.errorBanner} ${t.contactPage.fallbackWhatsappNote}`);
    } finally {
      setSubmitting(false);
    }
  };

  const copyMessage = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const inputBaseClass =
    'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-slate-400 transition focus:border-teal-600 focus:outline-hidden';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
      <h2 className="text-2xl font-extrabold text-navy-900">{t.contactPage.formTitle}</h2>
      <p className="mt-2 text-sm text-slate-600">{t.contactPage.formSubtitle}</p>

      {savedRecord && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
            <div className="space-y-3 w-full">
              <div>
                <h3 className="text-base font-extrabold">{t.contactPage.successTitle}</h3>
                <p className="mt-1 text-sm text-emerald-900">{t.contactPage.successBody}</p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-white p-3 text-xs text-slate-700 whitespace-pre-line">
                <span className="mb-1 block font-bold text-emerald-800">
                  {t.contactPage.previewLabel}:
                </span>
                {preparedMessage}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(preparedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-extrabold text-navy-950 shadow-sm transition hover:bg-whatsapp-dark hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.contactPage.openWhatsappBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400 bg-white px-4 py-3 text-sm font-bold text-emerald-900 hover:bg-emerald-100"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? t.contactPage.copiedBtn : t.contactPage.copyMessageBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {serverError && (
        <div role="alert" className="mt-6 rounded-2xl border border-red-300 bg-red-50 p-5 text-red-950">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div className="space-y-3 w-full">
              <p className="text-sm font-bold">{serverError}</p>
              {preparedMessage && (
                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-xs font-extrabold text-navy-950"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.contactPage.openWhatsappBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyMessage}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-300 bg-white px-4 py-2.5 text-xs font-bold text-red-900"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? t.contactPage.copiedBtn : t.contactPage.copyMessageBtn}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className="visually-hidden"
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.fullName} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={f.fullNamePlaceholder}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              className={inputBaseClass}
            />
            {errors.fullName && (
              <p id="err-fullName" className="mt-1 text-xs font-semibold text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phoneNumber" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.phoneNumber} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              enterKeyHint="next"
              dir="ltr"
              value={form.phoneNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={f.phoneNumberPlaceholder}
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={errors.phoneNumber ? 'err-phoneNumber' : undefined}
              className={inputBaseClass}
            />
            {errors.phoneNumber && (
              <p id="err-phoneNumber" className="mt-1 text-xs font-semibold text-red-600">
                {errors.phoneNumber}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="serviceCategory" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.serviceCategory} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <select
              id="serviceCategory"
              name="serviceCategory"
              required
              value={form.serviceCategory}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.serviceCategory)}
              className={inputBaseClass}
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat.apiValue} value={cat.apiValue}>
                  {cat.title[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="specificService" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.specificService} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <select
              id="specificService"
              name="specificService"
              required
              value={form.specificService}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.specificService)}
              className={inputBaseClass}
            >
              {availableServices.map((srv) => (
                <option key={srv.id} value={srv.name.en}>
                  {srv.name[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="itemDescription" className="mb-1.5 block text-sm font-bold text-navy-900">
            {f.itemDescription} <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <textarea
            id="itemDescription"
            name="itemDescription"
            rows={3}
            required
            value={form.itemDescription}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={f.itemDescriptionPlaceholder}
            aria-invalid={Boolean(errors.itemDescription)}
            aria-describedby={errors.itemDescription ? 'err-itemDescription' : undefined}
            className={inputBaseClass}
          />
          {errors.itemDescription && (
            <p id="err-itemDescription" className="mt-1 text-xs font-semibold text-red-600">
              {errors.itemDescription}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quantity" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.quantity} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <input
              id="quantity"
              name="quantity"
              type="text"
              required
              enterKeyHint="next"
              value={form.quantity}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder={f.quantityPlaceholder}
              aria-invalid={Boolean(errors.quantity)}
              aria-describedby={errors.quantity ? 'err-quantity' : undefined}
              className={inputBaseClass}
            />
            {errors.quantity && (
              <p id="err-quantity" className="mt-1 text-xs font-semibold text-red-600">
                {errors.quantity}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="condition" className="mb-1.5 block text-sm font-bold text-navy-900">
              {f.condition} <span aria-hidden="true" className="text-red-600">*</span>
            </label>
            <select
              id="condition"
              name="condition"
              required
              value={form.condition}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.condition)}
              aria-describedby={errors.condition ? 'err-condition' : undefined}
              className={inputBaseClass}
            >
              <option value="">{f.selectCondition}</option>
              {f.conditions.map((cond) => (
                <option key={cond} value={cond}>
                  {cond}
                </option>
              ))}
            </select>
            {errors.condition && (
              <p id="err-condition" className="mt-1 text-xs font-semibold text-red-600">
                {errors.condition}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="pickupLocation" className="mb-1.5 block text-sm font-bold text-navy-900">
            {f.pickupLocation} <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id="pickupLocation"
            name="pickupLocation"
            type="text"
            required
            autoComplete="street-address"
            enterKeyHint="next"
            value={form.pickupLocation}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder={f.pickupLocationPlaceholder}
            aria-invalid={Boolean(errors.pickupLocation)}
            aria-describedby={errors.pickupLocation ? 'err-pickupLocation' : undefined}
            className={inputBaseClass}
          />
          {errors.pickupLocation && (
            <p id="err-pickupLocation" className="mt-1 text-xs font-semibold text-red-600">
              {errors.pickupLocation}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="additionalMessage" className="mb-1.5 block text-sm font-bold text-navy-900">
            {f.additionalMessage}
          </label>
          <textarea
            id="additionalMessage"
            name="additionalMessage"
            rows={2}
            value={form.additionalMessage}
            onChange={handleChange}
            placeholder={f.additionalMessagePlaceholder}
            className={inputBaseClass}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-4 text-base font-extrabold text-navy-950 shadow-md transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
          <span>{submitting ? t.contactPage.submittingBtn : t.contactPage.submitBtn}</span>
        </button>
      </form>
    </div>
  );
}
