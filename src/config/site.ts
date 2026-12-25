/**
 * Centralized site configuration for Warda Al Ard Trading LLC.
 * Verified phone numbers, WhatsApp, and email addresses are configured below.
 * Update officeAddress, domain, googleMapsEmbedUrl, and formEndpoint when ready.
 */
export const siteConfig = {
  companyName: 'Warda Al Ard Trading LLC',
  shortName: 'Warda Al Ard',
  tagline: 'Sourcing Quality. Supplying Food. Building Trust.',
  industry: 'Foodstuff Trading & Wholesale Distribution',
  country: 'United Arab Emirates',
  domain: 'https://wardaalard.ae', // Replace with confirmed production domain

  // Verified business contact details
  phoneDisplay: '+971 56 131 1748',
  phoneHref: '+971561311748',
  phones: [
    { display: '+971 56 131 1748', href: '+971561311748' },
    { display: '+971 55 206 9679', href: '+971552069679' },
  ],
  email: 'mubgafco1@gmail.com',
  secondaryEmail: 'mubarakahmed01977@gmail.com',
  emails: ['mubgafco1@gmail.com', 'mubarakahmed01977@gmail.com'],
  whatsappNumber: '971561311748', // Primary WhatsApp number (international format, digits only)
  whatsappDefaultMessage:
    'Hello Warda Al Ard Trading LLC, I would like to enquire about wholesale foodstuff distribution, available products, and bulk supply terms. Please share more information.',
  whatsappConfigured: true,

  officeAddress: {
    line1: 'Office / Warehouse Address Placeholder',
    line2: 'Industrial / Trading District (To Be Confirmed)',
    city: 'United Arab Emirates',
  },

  businessHours: 'Business hours to be confirmed upon enquiry',

  // Optional Google Maps embed URL (e.g. https://www.google.com/maps/embed?pb=...)
  // Leave empty to display the clean corporate UAE map placeholder card.
  googleMapsEmbedUrl: '',

  // Optional backend endpoint for the Contact RFQ form (e.g. Formspree, custom API, etc.)
  // When empty, the form will NOT fake a submission — it will transparently provide
  // validated direct WhatsApp and Email handoff options.
  formEndpoint: '',

  // Social media placeholders — leave empty if not yet active
  socialLinks: {
    linkedin: '',
    instagram: '',
    facebook: '',
  },
} as const;
