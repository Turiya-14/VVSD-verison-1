import { site } from "./site";

/**
 * Builds a wa.me link to the business number in site.ts (or WHATSAPP_NUMBER). With no number it falls back to wa.me/?text=,
 * which opens WhatsApp with the message but no recipient (a TODO before launch).
 */
export function whatsappHref(message: string) {
  const number = (site.whatsappNumber ?? "").replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}
