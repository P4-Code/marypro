import { siteContent } from '@/src/data/site-content';

function sanitizeWhatsappNumber(value: string): string {
  return value.replace(/\D/g, '');
}

function buildWhatsappUrl(message: string): string {
  if (!WHATSAPP_NUMBER) {
    return '#contact';
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

type WhatsappContextKey = Exclude<keyof typeof siteContent.global.whatsappMessages, 'serviceTemplate'>;

function applyTemplate(template: string, variables: Record<string, string>): string {
  return Object.entries(variables).reduce(
    (result, [key, value]) => result.replace(new RegExp(`\\{${key}\\}`, 'g'), value),
    template
  );
}

export const WHATSAPP_NUMBER = sanitizeWhatsappNumber(siteContent.global.whatsappNumber);
export const INSTAGRAM_LINK = siteContent.global.socialLinks.instagram;
export const LINKEDIN_LINK = siteContent.global.socialLinks.linkedin;
export const WHATSAPP_LINK = buildWhatsappUrl(siteContent.global.whatsappMessages.default);

export function createContextWhatsappLink(context: WhatsappContextKey): string {
  const message = siteContent.global.whatsappMessages[context] ?? siteContent.global.whatsappMessages.default;
  return buildWhatsappUrl(message);
}

export function createServiceWhatsappLink(serviceName: string): string {
  const message = applyTemplate(siteContent.global.whatsappMessages.serviceTemplate, { service: serviceName });
  return buildWhatsappUrl(message);
}

export function createWhatsappLinkFromMessage(message: string): string {
  return buildWhatsappUrl(message);
}
