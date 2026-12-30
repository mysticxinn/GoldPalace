import { SELL_LINK } from "@/lib/contact";
import { CtaLink } from "./CtaLink";
import { MaskedWords, Reveal } from "./motion";

const pieces = [
  "Alianças e anéis antigos",
  "Correntes e pulseiras quebradas",
  "Brincos sem par",
  "Peças herdadas ou fora de uso",
];

export function IdleGold() {
  return (
    <section id="ouro-parado" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-36">
        <div>
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-10 bg-primary" />
              Ouro parado
            </p>
          </Reveal>
          <h2 className="section-title mt-6">
            <MaskedWords text="Suas joias esquecidas" />{" "}
            <MaskedWords text="podem ter valor." delay={0.25} className="italic text-gold-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              Aquela peça guardada na gaveta há anos pode se transformar em um bom negócio. Descubra
              com a GP quanto vale o ouro que você não usa mais.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <CtaLink href="#simulador">Avaliar meu ouro</CtaLink>
              <CtaLink href={SELL_LINK} variant="outline">
                Falar no WhatsApp
              </CtaLink>
            </div>
          </Reveal>
        </div>

        <ul className="self-center border-t border-border">
          {pieces.map((piece, i) => (
            <li key={piece} className="border-b border-border">
              <Reveal delay={i * 0.1}>
                <div className="group flex items-baseline gap-6 py-6 sm:py-8">
                  <span className="text-xs font-semibold tracking-[0.24em] text-primary">0{i + 1}</span>
                  <span className="font-display text-3xl leading-tight text-foreground transition-transform duration-700 ease-out group-hover:translate-x-2 sm:text-4xl">
                    {piece}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
