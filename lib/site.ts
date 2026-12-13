import { WHATSAPP_PHONE } from "./whatsapp";

/** Endereço público do site. Troque por NEXT_PUBLIC_SITE_URL quando houver domínio próprio. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://arigato-lp.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "Promar · Representante Arigatô Pescados";

export const SITE_TITLE = "Pescados no atacado em Brasília | Promar, representante Arigatô Pescados";

export const SITE_DESCRIPTION =
  "Fornecedor de pescados em Brasília e entorno: camarões, filés e postas, peixes inteiros e frutos do mar Arigatô para restaurantes, peixarias, mercados e pessoa física. Pedido mínimo de uma caixa, entrega em até 48 horas. Peça a lista pelo WhatsApp.";

/** Telefone em formato E.164 legível, ex.: +55 61 98311-8785 */
export const PHONE_DISPLAY = WHATSAPP_PHONE.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/, "+$1 $2 $3-$4");
