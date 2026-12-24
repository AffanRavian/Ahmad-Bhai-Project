/**
 * Reads a Saudi mobile number the way people type it: 05…, 5…, +966…, 00966… or 966…, with spaces
 * or dashes, in Western or Arabic digits. Returns "+9665XXXXXXXX", or null if it is not one.
 */
export function parseSaudiMobile(input: string): string | null {
  const typed = input
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    // Phones often add invisible direction marks to a copied number.
    .replace(/[\s().\-\u2010-\u2015\p{Cf}]/gu, "");
  const match = /^(?:(?:\+|00)?966)?0?(5\d{8})$/.exec(typed);
  return match ? `+966${match[1]}` : null;
}

/** "+966500000000" becomes "+966 50 000 0000". */
export function formatPhone(e164: string): string {
  return e164.replace(/^(\+966)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4");
}

export function callLink(e164: string): string {
  return `tel:${e164}`;
}

/** With a message, WhatsApp opens with it already written. Nothing is sent by opening the link. */
export function whatsAppLink(e164: string, message?: string): string {
  const chat = `https://wa.me/${e164.replace("+", "")}`;
  return message ? `${chat}?text=${encodeURIComponent(message)}` : chat;
}
