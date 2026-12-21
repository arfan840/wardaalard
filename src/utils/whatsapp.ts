import { siteConfig } from '../config/site';

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(message || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function buildCategoryWhatsAppMessage(categoryName: string): string {
  return `Hello Warda Al Ard Trading LLC, I would like to enquire about your ${categoryName} options, availability, and warehousing terms. Please share more information.`;
}

export function buildEnquirySummaryText(data: {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  storageRequirement: string;
  productCategory: string;
  estimatedQuantity: string;
  message: string;
}): string {
  return [
    'Hello Warda Al Ard Trading LLC,',
    '',
    'I would like to submit a food storage enquiry:',
    `Name: ${data.fullName}`,
    `Company: ${data.companyName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Storage Requirement: ${data.storageRequirement}`,
    `Product Category: ${data.productCategory}`,
    `Estimated Storage Quantity: ${data.estimatedQuantity || 'Not specified'}`,
    '',
    'Message:',
    data.message,
  ].join('\n');
}
