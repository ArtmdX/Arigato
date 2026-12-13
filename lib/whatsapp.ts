export const WHATSAPP_PHONE = (
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "5561983118785"
).replace(/\D/g, "");

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
