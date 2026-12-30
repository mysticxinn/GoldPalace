import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import hero from "@/assets/hero-ouro.webp.asset.json";
import { BUY_LINK, SELL_LINK } from "@/lib/contact";
import { CtaLink } from "./CtaLink";
import { EASE, MaskedWords } from "./motion";

const START = 1.55;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="topo" ref={ref} className="relative flex min-h-svh items-end overflow-hidden lg:items-center">
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <motion.img
          src={hero.url}
          alt="Barras e moedas de ouro sobre pedra negra polida"
          fetchPriority="high"
          decoding="async"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 2.6, ease: EASE, delay: 1.1 }}
          className="h-full w-full object-cover object-[74%_center]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-(image:--gradient-hero-mobile) lg:bg-(image:--gradient-hero)" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative mx-auto w-full max-w-7xl px-5 pt-32 pb-24 sm:px-8 lg:pb-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: START }}
          className="eyebrow"
        >
          <span className="h-px w-10 bg-primary" />
          Ouro e prata · Canoas - RS
        </motion.p>

        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.7rem,6.6vw,5.25rem)] leading-[0.98] text-foreground">
          <MaskedWords text="Seu ouro tem valor." delay={START + 0.15} onLoad className="block" />
          <MaskedWords
            text="Negocie com a GP."
            delay={START + 0.4}
            onLoad
            className="block italic text-gold-gradient"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: START + 0.75 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Compra e venda de ouro e prata em Canoas. Transparência e atendimento personalizado em cada
          negociação.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: START + 0.95 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <CtaLink href={SELL_LINK}>Vender meu ouro</CtaLink>
          <CtaLink href={BUY_LINK} variant="outline">
            Comprar ouro e prata
          </CtaLink>
        </motion.div>
      </motion.div>

      <motion.a
        href="#servicos"
        aria-label="Rolar para serviços"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: START + 1.4 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground lg:flex"
      >
        Role
        <span className="scroll-cue relative block h-10 w-px overflow-hidden bg-border" />
      </motion.a>
    </section>
  );
}
