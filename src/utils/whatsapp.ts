import { siteConfig } from '../config/site';

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(message || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function buildCategoryWhatsAppMessage(categoryName: string): string {
  return `Hello Warda Al Ard Trading LLC, I would like to enquire about wholesale supply and availability for ${categoryName}. Please share packaging details, MOQ, and pricing.`;
}

export function buildEnquirySummaryText(data: {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryType: string;
  productCategory: string;
  estimatedQuantity: string;
  message: string;
}): string {
  return [
    'Hello Warda Al Ard Trading LLC,',
    '',
    'I would like to submit a wholesale distribution enquiry:',
    `Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Enquiry Type: ${data.enquiryType}`,
    `Product Category: ${data.productCategory}`,
    `Estimated Order Quantity: ${data.estimatedQuantity || 'Not specified'}`,
    '',
    'Message:',
    data.message,
  ].join('\n');
}
