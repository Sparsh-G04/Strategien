import { WHATSAPP_NUMBER } from "./constants";

export interface WhatsAppFormData {
  name: string;
  sport: string;
  message: string;
}

/**
 * Builds a wa.me deep link with the contact-form fields pre-filled into the
 * WhatsApp message text. No backend needed — the browser is redirected here
 * on form submit (see components/contact/ContactForm.tsx).
 */
export function buildWhatsAppLink({
  name,
  sport,
  message,
}: WhatsAppFormData): string {
  const lines = [
    "New enquiry from the website:",
    `Name: ${name}`,
    `Interested in: ${sport}`,
    `Message: ${message}`,
  ];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Builds a wa.me deep link to buy a specific product, pre-filling the message
 * with the product name and price. Used by the "Buy" button on deal cards.
 */
export function buildProductWhatsAppLink(product: {
  name: string;
  price: string;
}): string {
  const lines = [
    "Hi! I'd like to buy this product:",
    `Product: ${product.name}`,
    `Price: ${product.price}`,
  ];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Builds a wa.me deep link requesting a quotation for a facility-construction
 * service. Used by the "Get Quotation" button on facility cards (no price).
 */
export function buildQuotationWhatsAppLink(service: { name: string }): string {
  const lines = [
    "Hi! I'd like a quotation for the following service:",
    `Service: ${service.name}`,
  ];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}
