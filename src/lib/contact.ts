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

/** What the visitor tells the simulator about the piece they want to sell. */
export type EvaluationInput = { piece: string; karat: string; weight: string };

/** Keeps only digits and one decimal separator, as typed for a weight in grams. */
export function sanitizeWeight(value: string): string {
  const cleaned = value.replace(/[^0-9.,]/g, "").replace(/\./g, ",");
  const [whole = "", ...rest] = cleaned.split(",");
  const decimals = rest.join("").slice(0, 2);
  return (rest.length > 0 ? `${whole.slice(0, 5)},${decimals}` : whole.slice(0, 5)).trim();
}

/** WhatsApp message asking for an evaluation; it never carries a price. */
export function evaluationMessage({ piece, karat, weight }: EvaluationInput): string {
  const grams = sanitizeWeight(weight).replace(/,$/, "");
  return [
    "Olá! Gostaria de uma avaliação personalizada do meu ouro.",
    `Tipo de peça: ${piece}`,
    `Quilatagem: ${karat}`,
    `Peso aproximado: ${grams ? `${grams} g` : "não sei informar"}`,
  ].join("\n");
}

export function evaluationLink(input: EvaluationInput): string {
  return whatsappLink(evaluationMessage(input));
}

/** WhatsApp link asking whether a showcase category is available. */
export function availabilityLink(subject: string): string {
  return whatsappLink(`Olá! Gostaria de consultar a disponibilidade de ${subject}.`);
}
