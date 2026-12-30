import { ArrowUpRight, Coins, Gem } from "lucide-react";
import { BUY_LINK, availabilityLink } from "@/lib/contact";
import { CtaLink } from "./CtaLink";
import { MaskedWords, Reveal } from "./motion";

const categories = [
  { name: "Ouro", symbol: "Au", text: "Itens em ouro para quem busca valor e tradição.", subject: "produtos em ouro" },
  { name: "Prata", symbol: "Ag", text: "Itens em prata, com atendimento direto para a sua escolha.", subject: "produtos em prata" },
  { name: "Joias", icon: Gem, text: "Anéis, correntes, pulseiras e outras peças.", subject: "joias" },
  { name: "Moedas", icon: Coins, text: "Moedas em ouro e prata, conforme a disponibilidade.", subject: "moedas" },
];

export function Showcase() {
  return (
    <section id="vitrine" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8 lg:py-36">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-10 bg-primary" />
              Vitrine
            </p>
          </Reveal>
          <h2 className="section-title mt-6">
            <MaskedWords text="Encontre a peça" />{" "}
            <MaskedWords text="que procura." delay={0.2} className="italic text-gold-gradient" />
          </h2>
        </div>
        <Reveal delay={0.2}>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Os produtos mudam com frequência. Escolha uma categoria e consulte pelo WhatsApp o que
            está disponível agora.
          </p>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {categories.map((category, i) => (
          <li key={category.name}>
            <Reveal delay={i * 0.1} className="h-full">
              <a
                href={availabilityLink(category.subject)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar disponibilidade de ${category.name}`}
                className="service-card group flex h-full flex-col rounded-3xl border border-border bg-card p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-8"
              >
                <span className="flex size-16 items-center justify-center rounded-full border border-primary/35 font-display text-2xl text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  {category.icon ? <category.icon className="size-6" strokeWidth={1.5} /> : category.symbol}
                </span>
                <h3 className="mt-10 font-display text-4xl text-foreground">{category.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{category.text}</p>
                <span className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary">
                  Consultar disponibilidade
                  <ArrowUpRight className="size-4 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={0.2}>
        <div className="mt-12 flex justify-center">
          <CtaLink href={BUY_LINK} variant="outline" className="w-full sm:w-auto">
            Consultar produtos
          </CtaLink>
        </div>
      </Reveal>
    </section>
  );
}
