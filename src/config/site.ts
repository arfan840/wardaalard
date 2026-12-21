/**
 * Centralized site configuration for Warda Al Ard Trading LLC.
 * Update placeholder values here with confirmed company details before publishing.
 */
export const siteConfig = {
  companyName: 'Warda Al Ard Trading LLC',
  shortName: 'Warda Al Ard',
  tagline: 'Sourcing Quality. Supplying Food. Building Trust.',
  industry: 'Foodstuff Trading & Wholesale Distribution',
  country: 'United Arab Emirates',
  domain: 'https://wardaalard.ae', // Replace with confirmed production domain

  // Contact placeholders — update with verified details
  phoneDisplay: '+971 XX XXX XXXX',
  phoneHref: '+971000000000',
  email: 'info@wardaalard.ae', // Placeholder business email
  whatsappNumber: '971500000000', // Digits only, international format without '+' — replace with live WhatsApp number
  whatsappDefaultMessage:
    'Hello Warda Al Ard Trading LLC, I would like to enquire about wholesale foodstuff distribution, available products, and bulk supply terms. Please share more information.',
  whatsappConfigured: false, // Set to true once the real WhatsApp number is entered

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
