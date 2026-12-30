/** Contact details and WhatsApp links for GP Compro Ouro. */
export const WHATSAPP_NUMBER = "5551990159211";
export const PHONE_DISPLAY = "(51) 99015-9211";
export const INSTAGRAM_URL = "https://www.instagram.com/gp_compro_ouro/";
export const INSTAGRAM_HANDLE = "@gp_compro_ouro";
export const LOCATION = "Canoas - RS";

export const SELL_MESSAGE = "Olá! Gostaria de informações para vender ouro ou prata.";
export const BUY_MESSAGE = "Olá! Gostaria de conhecer os produtos disponíveis para compra.";

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const SELL_LINK = whatsappLink(SELL_MESSAGE);
export const BUY_LINK = whatsappLink(BUY_MESSAGE);
export const WHATSAPP_LINK = whatsappLink();
