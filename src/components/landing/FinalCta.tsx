import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import texture from "@/assets/textura-ouro.webp.asset.json";
import { BUY_LINK, SELL_LINK } from "@/lib/contact";
import { CtaLink } from "./CtaLink";
import { MaskedWords, Reveal } from "./motion";

export function FinalCta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="contato" ref={ref} className="relative scroll-mt-20 overflow-hidden border-t border-border">
      <motion.img
        src={texture.url}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ y }}
        className="absolute inset-0 h-[120%] w-full -translate-y-[10%] object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-(image:--gradient-cta)" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 py-28 text-center sm:px-8 lg:py-44">
        <Reveal>
          <p className="eyebrow justify-center">
            <span className="h-px w-10 bg-primary" />
            Fale com a GP
            <span className="h-px w-10 bg-primary" />
          </p>
        </Reveal>
        <h2 className="mt-7 font-display text-[clamp(2.7rem,7.5vw,5.8rem)] leading-[1] text-foreground">
          <MaskedWords text="Seu próximo negócio" className="block" />
          <MaskedWords text="começa aqui." delay={0.25} className="block italic text-gold-gradient" />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Escolha o seu caminho e converse direto com a GP pelo WhatsApp. A mensagem já vai pronta.
          </p>
        </Reveal>
        <Reveal delay={0.45} className="w-full">
          <div className="mt-11 flex flex-col justify-center gap-4 sm:flex-row">
            <CtaLink href={SELL_LINK}>Vender meu ouro</CtaLink>
            <CtaLink href={BUY_LINK} variant="outline">
              Comprar ouro e prata
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
