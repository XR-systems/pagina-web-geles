export const WHATSAPP_NUMBER = "1234567890";

export function waUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
