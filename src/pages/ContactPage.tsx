import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { siteConfig } from '../config/site';
import { enquiryTypeOptions, productCategoryOptions } from '../data/content';
import { buildEnquirySummaryText, buildWhatsAppUrl } from '../utils/whatsapp';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryType: string;
  productCategory: string;
  estimatedQuantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent'; message: string }
  | { state: 'handoff'; message: string; summary: string }
  | { state: 'error'; message: string };

const initialValues: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  enquiryType: 'Wholesale Distribution',
  productCategory: 'Dates',
  estimatedQuantity: '',
  message: '',
};

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const typeParam = searchParams.get('type') || searchParams.get('requirement');

    setValues((prev) => ({
      ...prev,
      productCategory:
        categoryParam &&
        productCategoryOptions.includes(categoryParam as (typeof productCategoryOptions)[number])
          ? categoryParam
          : prev.productCategory,
      enquiryType:
        typeParam &&
        enquiryTypeOptions.includes(typeParam as (typeof enquiryTypeOptions)[number])
          ? typeParam
          : prev.enquiryType,
    }));
  }, [searchParams]);

  function validate(data: FormValues): FormErrors {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!data.companyName.trim()) {
      next.companyName = 'Please enter your company name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (data.phone.replace(/[^\d+]/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!data.enquiryType) {
      next.enquiryType = 'Please select an enquiry type.';
    }
    if (!data.productCategory) {
      next.productCategory = 'Please select a product category.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message =
        'Please share a brief description of your wholesale enquiry (at least 10 characters).';
    }
    return next;
  }

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status.state !== 'idle' && status.state !== 'submitting') {
      setStatus({ state: 'idle' });
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        state: 'error',
        message: 'Please review and complete the highlighted fields before submitting.',
      });
      return;
    }

    const summary = buildEnquirySummaryText(values);

    if (siteConfig.formEndpoint) {
      setStatus({ state: 'submitting' });
      try {
        const response = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error(`Submission failed (${response.status})`);
        }

        setStatus({
          state: 'sent',
          message:
            'Thank you. Your wholesale enquiry has been submitted to Warda Al Ard Trading LLC.',
        });
        setValues(initialValues);
      } catch {
        setStatus({
          state: 'handoff',
          message:
            'We could not reach the enquiry server right now. Your message has NOT been sent automatically — please send it directly using WhatsApp or Email below.',
          summary,
        });
      }
      return;
    }

    // Honest no-backend handling: never fake a successful form submission.
    setStatus({
      state: 'handoff',
      message:
        'Your enquiry details have been validated, however online form delivery is not yet connected to a live backend server. No message has been transmitted automatically — please send your pre-filled RFQ directly via WhatsApp or Email below.',
      summary,
    });
  }

  const inputClasses = (hasError?: string) =>
    `mt-1.5 w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#252B29] placeholder-[#525B58]/55 transition-colors focus:border-[#173F32] focus:outline-none focus:ring-2 focus:ring-[#173F32]/15 ${
      hasError ? 'border-red-600/70' : 'border-[#173F32]/18'
    }`;

  return (
    <>
      <SeoHead
        title="Contact Us | Wholesale Foodstuff RFQ UAE"
        description="Contact Warda Al Ard Trading LLC to request wholesale quotes for bulk dates, tomato paste, pasta, meat, and essential food commodities in the United Arab Emirates."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact Us"
        title="Request a Wholesale Quotation"
        description="Share your required product category, estimated carton or pallet quantity, and delivery destination in the UAE or export region."
        image="/images/about-corporate.jpg"
        imageAlt="Modern commercial food distribution hub exterior (illustrative image)"
      />

      <section className="bg-[#F7F5EE] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* RFQ Form */}
            <Reveal className="lg:col-span-7">
              <div className="rounded-sm border border-[#173F32]/12 bg-white p-7 shadow-[0_12px_36px_rgba(23,63,50,0.05)] sm:p-10">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#61966A]">
                  Wholesale Enquiry Form
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#173F32]">
                  Send a Trade RFQ
                </h2>
                <p className="mt-2 text-sm text-[#525B58]">
                  Fields marked with <span className="text-[#9D7F47]">*</span> are required.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Full Name <span className="text-[#9D7F47]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="e.g. Tariq Al Mansoori"
                        className={inputClasses(errors.fullName)}
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="companyName" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Company Name <span className="text-[#9D7F47]">*</span>
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        autoComplete="organization"
                        value={values.companyName}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder="Your company or trading name"
                        className={inputClasses(errors.companyName)}
                        aria-invalid={Boolean(errors.companyName)}
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Email Address <span className="text-[#9D7F47]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="name@company.ae"
                        className={inputClasses(errors.email)}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Phone Number <span className="text-[#9D7F47]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+971 XX XXX XXXX"
                        className={inputClasses(errors.phone)}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiryType" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Enquiry Type <span className="text-[#9D7F47]">*</span>
                      </label>
                      <select
                        id="enquiryType"
                        value={values.enquiryType}
                        onChange={(e) => handleChange('enquiryType', e.target.value)}
                        className={inputClasses(errors.enquiryType)}
                      >
                        {enquiryTypeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="productCategory" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                        Product Category <span className="text-[#9D7F47]">*</span>
                      </label>
                      <select
                        id="productCategory"
                        value={values.productCategory}
                        onChange={(e) => handleChange('productCategory', e.target.value)}
                        className={inputClasses(errors.productCategory)}
                      >
                        {productCategoryOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="estimatedQuantity" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                      Estimated Order Quantity
                    </label>
                    <input
                      id="estimatedQuantity"
                      type="text"
                      value={values.estimatedQuantity}
                      onChange={(e) => handleChange('estimatedQuantity', e.target.value)}
                      placeholder="e.g. Cartons, pallets, 5 kg boxes, tons, or 20ft/40ft container"
                      className={inputClasses()}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#173F32]">
                      Message <span className="text-[#9D7F47]">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share details such as preferred brand, pack size (e.g., 5 kg dates, 400 g/800 g paste, 500 g/1 kg pasta), delivery location, and timeline..."
                      className={inputClasses(errors.message)}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  {status.state === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <p>{status.message}</p>
                    </div>
                  )}

                  {status.state === 'sent' && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-sm border border-[#61966A]/45 bg-[#EBF2EC] p-4 text-sm text-[#173F32]"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#173F32]" />
                      <p>{status.message}</p>
                    </div>
                  )}

                  {status.state === 'handoff' && (
                    <div
                      role="status"
                      className="rounded-sm border border-[#C5A56A]/60 bg-[#F7F5EE] p-5 text-sm text-[#252B29]"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9D7F47]" />
                        <div>
                          <p className="font-semibold text-[#173F32]">
                            Direct Delivery Required (No Live Backend Configured)
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#525B58]">
                            {status.message}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                        <a
                          href={buildWhatsAppUrl(status.summary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#173F32] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F5EE] transition-colors hover:bg-[#102D24]"
                        >
                          <MessageCircle className="h-4 w-4 text-[#DFC99A]" />
                          Send via WhatsApp
                        </a>
                        <a
                          href={`mailto:${siteConfig.email}?cc=${encodeURIComponent(
                            siteConfig.secondaryEmail
                          )}&subject=${encodeURIComponent(
                            `Wholesale RFQ — ${values.productCategory} (${values.companyName})`
                          )}&body=${encodeURIComponent(status.summary)}`}
                          className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#173F32]/25 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#173F32] transition-colors hover:bg-[#EBF2EC]"
                        >
                          <Mail className="h-4 w-4" />
                          Open in Email App
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status.state === 'submitting'}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#173F32] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5EE] transition-all hover:bg-[#102D24] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      <Send className="h-4 w-4 text-[#C5A56A]" />
                      {status.state === 'submitting' ? 'Submitting...' : 'Submit RFQ'}
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>

            {/* Direct Contact Info & Map Placeholder */}
            <Reveal delay={100} className="space-y-6 lg:col-span-5">
              <div className="rounded-sm bg-[#173F32] p-8 text-[#F7F5EE] shadow-sm sm:p-9">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#DFC99A]">
                  Direct Contact
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Connect With Sales
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F5EE]/78">
                  Reach our sales team directly by phone, email, or WhatsApp for wholesale
                  availability, product specifications, and quotations.
                </p>

                <ul className="mt-7 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F7F5EE]/10 text-[#DFC99A]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#DFC99A]">
                        Contact Numbers
                      </p>
                      <div className="mt-0.5 flex flex-col gap-1">
                        {siteConfig.phones.map((p) => (
                          <a
                            key={p.href}
                            href={`tel:${p.href}`}
                            className="font-medium text-white transition-colors hover:text-[#DFC99A]"
                          >
                            {p.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F7F5EE]/10 text-[#DFC99A]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#DFC99A]">
                        Business Emails
                      </p>
                      <div className="mt-0.5 flex flex-col gap-1">
                        {siteConfig.emails.map((addr) => (
                          <a
                            key={addr}
                            href={`mailto:${addr}`}
                            className="break-all font-medium text-white transition-colors hover:text-[#DFC99A]"
                          >
                            {addr}
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#F7F5EE]/10 text-[#DFC99A]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.16em] text-[#DFC99A]">
                        UAE Office Address
                      </p>
                      <p className="mt-0.5 text-white/90">
                        {siteConfig.officeAddress.line1}
                        <br />
                        {siteConfig.officeAddress.line2}
                        <br />
                        {siteConfig.officeAddress.city}
                      </p>
                    </div>
                  </li>
                </ul>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C5A56A] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#173F32] transition-colors hover:bg-[#DFC99A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="overflow-hidden rounded-sm border border-[#173F32]/12 bg-white shadow-sm">
                {siteConfig.googleMapsEmbedUrl ? (
                  <iframe
                    title="Warda Al Ard Trading LLC location map"
                    src={siteConfig.googleMapsEmbedUrl}
                    className="h-72 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="bg-subtle-grid-dark flex h-72 flex-col items-center justify-center p-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EBF2EC] text-[#173F32]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#173F32]">
                      Google Maps Embed Placeholder
                    </h3>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#525B58]">
                      Verified UAE office and warehouse coordinates will be embedded here
                      once the exact address is confirmed.
                    </p>
                    <p className="mt-3 rounded-sm bg-[#F7F5EE] px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#173F32]">
                      United Arab Emirates
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
