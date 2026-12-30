import sellImage from "@/assets/avaliacao-ouro.webp.asset.json";
import buyImage from "@/assets/joias-prata-ouro.webp.asset.json";
import { BUY_LINK, SELL_LINK } from "@/lib/contact";
import { CtaLink } from "./CtaLink";
import { MaskedWords, ParallaxImage, Reveal } from "./motion";

const services = [
  {
    number: "01",
    tag: "Para quem quer vender",
    title: "Compramos ouro e prata",
    text: "Tem ouro ou prata parados em casa? Fale com a GP, apresente suas peças e solicite uma avaliação cuidadosa, explicada passo a passo.",
    cta: "Solicitar avaliação",
    href: SELL_LINK,
    image: sellImage.url,
    alt: "Avaliação de uma corrente e anéis de ouro com lupa de joalheiro",
  },
  {
    number: "02",
    tag: "Para quem quer comprar",
    title: "Vendemos ouro e prata",
    text: "Procurando ouro ou prata para adquirir? Consulte os produtos disponíveis no momento e receba atendimento direto para escolher com segurança.",
    cta: "Consultar produtos",
    href: BUY_LINK,
    image: buyImage.url,
    alt: "Barras de prata, correntes e anéis de ouro e prata sobre ardósia",
  },
] as const;

export function Services() {
  return (
    <section id="servicos" className="relative mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8 lg:py-36">
      <Reveal>
        <p className="eyebrow">
          <span className="h-px w-10 bg-primary" />
          Serviços
        </p>
      </Reveal>
      <h2 className="section-title mt-6 max-w-3xl">
        <MaskedWords text="Dois caminhos, o mesmo" />{" "}
        <MaskedWords text="cuidado." delay={0.25} className="italic text-gold-gradient" />
      </h2>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2 lg:gap-8">
        {services.map((service, i) => (
          <Reveal key={service.number} delay={i * 0.15}>
            <article className="service-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative overflow-hidden">
                <ParallaxImage
                  src={service.image}
                  alt={service.alt}
                  className="aspect-[4/3] w-full sm:aspect-[16/10]"
                  imgClassName="transition-[scale] duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-(image:--gradient-card-fade)" />
                <span className="absolute top-6 left-6 font-display text-5xl text-gold-gradient">
                  {service.number}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-10">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-primary">
                  {service.tag}
                </p>
                <h3 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-5xl">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{service.text}</p>
                <div className="mt-9 flex flex-1 items-end">
                  <CtaLink href={service.href} variant={i === 0 ? "gold" : "outline"} className="w-full sm:w-auto">
                    {service.cta}
                  </CtaLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
