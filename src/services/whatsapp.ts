import { QuoteRequest } from '../types';

/**
 * Normalizes phone numbers for WhatsApp URL (removes spaces, dashes, parentheses, plus sign)
 * Defaults to Kenyan country code 254 if a local 07... number is provided
 */
export function formatWhatsAppNumber(phone: string): string {
  let cleaned = phone.replace(/[^0-9]/g, '');
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    cleaned = '254' + cleaned.slice(1);
  }
  return cleaned;
}

/**
 * Generates direct WhatsApp URL for "I WANT SOMETHING LIKE THIS"
 */
export function getProductInquiryUrl(whatsAppNumber: string, projectName: string, categoryName?: string): string {
  const phone = formatWhatsAppNumber(whatsAppNumber);
  const text = `Hello Chartis & Donis, I saw the *${projectName}* in your portfolio${categoryName ? ` (${categoryName})` : ''} and I would like to enquire about creating something similar for my celebration.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates direct WhatsApp URL for general quote request
 */
export function getGeneralQuoteUrl(whatsAppNumber: string, specificProject?: string): string {
  const phone = formatWhatsAppNumber(whatsAppNumber);
  let text = `Hello Chartis & Donis 👋\n\nI came across your portfolio and would like to enquire about a custom product & quotation.`;
  if (specificProject) {
    text += `\n\n*Product of Interest:* ${specificProject}`;
  }
  text += `\n\nPlease share more details and how we can get started.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates detailed structured WhatsApp message from interactive quote modal
 */
export function getStructuredQuoteUrl(whatsAppNumber: string, request: QuoteRequest): string {
  const phone = formatWhatsAppNumber(whatsAppNumber);
  const lines: string[] = [
    `*Wedding & Event Stationery Quotation Request*`,
    `----------------------------------------`,
    `*Studio:* Chartis & Donis`,
    `*Client:* ${request.clientName || 'Prospective Client'}`,
  ];

  if (request.clientPhone) {
    lines.push(`*Phone:* ${request.clientPhone}`);
  }
  if (request.eventDate) {
    lines.push(`*Event Date:* ${request.eventDate}`);
  }
  if (request.guestCount) {
    lines.push(`*Estimated Guests:* ${request.guestCount}`);
  }
  if (request.categoriesNeeded && request.categoriesNeeded.length > 0) {
    lines.push(`*Items Needed:* ${request.categoriesNeeded.join(', ')}`);
  }
  if (request.specificProject) {
    lines.push(`*Inspired by Portfolio Item:* ${request.specificProject}`);
  }
  if (request.notes) {
    lines.push(`*Special Notes / Theme:* ${request.notes}`);
  }

  lines.push(`----------------------------------------`);
  lines.push(`Please review and let me know your availability and estimated quotation.`);

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
