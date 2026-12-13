export const EVENT_TYPES = ["page_view", "whatsapp_click", "faq_open", "carousel", "scroll"] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export type TrackPayload = {
  type: EventType;
  label?: string;
  path: string;
  visitorId?: string;
  sessionId?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

/** Nomes legíveis dos botões de WhatsApp (valor de data-track-label). */
export const WHATSAPP_BUTTONS: Record<string, string> = {
  header: "Cabeçalho · Chamar no WhatsApp",
  hero: "Topo · Quero a lista de produtos",
  produtos: "Linhas de produto · Pedir a lista completa",
  cta_final: "Chamada final · Falar no WhatsApp",
  rodape: "Rodapé · número do WhatsApp",
};
