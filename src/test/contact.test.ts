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
