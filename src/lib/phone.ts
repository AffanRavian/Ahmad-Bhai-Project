/** "+966500000000" becomes "+966 50 000 0000". */
export function formatPhone(e164: string): string {
  return e164.replace(/^(\+966)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4");
}

export function callLink(e164: string): string {
  return `tel:${e164}`;
}

export function whatsAppLink(e164: string): string {
  return `https://wa.me/${e164.replace("+", "")}`;
}
