import { describe, expect, it } from "vitest";
import { BUY_LINK, SELL_LINK, WHATSAPP_LINK } from "@/lib/contact";

const text = (url: string) => new URL(url).searchParams.get("text");

describe("WhatsApp links", () => {
  it("points every link at the shop's number", () => {
    expect(WHATSAPP_LINK).toBe("https://wa.me/5551990159211");
    expect(SELL_LINK.startsWith("https://wa.me/5551990159211?text=")).toBe(true);
    expect(BUY_LINK.startsWith("https://wa.me/5551990159211?text=")).toBe(true);
  });

  it("opens the seller path with the sell message", () => {
    expect(text(SELL_LINK)).toBe("Olá! Gostaria de informações para vender ouro ou prata.");
  });

  it("opens the buyer path with the buy message", () => {
    expect(text(BUY_LINK)).toBe("Olá! Gostaria de conhecer os produtos disponíveis para compra.");
  });
});

describe("evaluation simulator", () => {
  it("sends piece, karat and weight to the shop's WhatsApp without any price", async () => {
    const { evaluationLink } = await import("@/lib/contact");
    const link = evaluationLink({ piece: "Corrente", karat: "18k", weight: "12,5" });
    expect(link.startsWith("https://wa.me/5551990159211?text=")).toBe(true);
    const message = text(link) ?? "";
    expect(message).toContain("Tipo de peça: Corrente");
    expect(message).toContain("Quilatagem: 18k");
    expect(message).toContain("Peso aproximado: 12,5 g");
    expect(message).not.toMatch(/R\$/);
  });

  it("says the weight is unknown when it is left empty", async () => {
    const { evaluationMessage } = await import("@/lib/contact");
    expect(evaluationMessage({ piece: "Anel", karat: "Não sei", weight: "" })).toContain(
      "Peso aproximado: não sei informar",
    );
  });

  it("keeps only a number in the weight", async () => {
    const { sanitizeWeight } = await import("@/lib/contact");
    expect(sanitizeWeight("12.5g")).toBe("12,5");
    expect(sanitizeWeight("abc")).toBe("");
  });
});

describe("showcase", () => {
  it("asks about the chosen category on the shop's WhatsApp", async () => {
    const { availabilityLink } = await import("@/lib/contact");
    const link = availabilityLink("moedas");
    expect(link.startsWith("https://wa.me/5551990159211?text=")).toBe(true);
    expect(text(link)).toBe("Olá! Gostaria de consultar a disponibilidade de moedas.");
  });
});
