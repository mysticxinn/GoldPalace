import { Eye, MessageCircle, Search, UserRound } from "lucide-react";
import { MaskedWords, Reveal } from "./motion";

const items = [
  {
    icon: UserRound,
    title: "Atendimento personalizado",
    text: "Cada cliente é atendido individualmente, com atenção ao que você precisa em cada negociação.",
  },
  {
    icon: Eye,
    title: "Transparência",
    text: "As condições são apresentadas de forma clara antes de qualquer decisão. Você entende tudo antes de fechar.",
  },
  {
    icon: Search,
    title: "Avaliação cuidadosa",
    text: "Suas peças são analisadas com atenção e a avaliação é explicada a você, sem pressa.",
  },
  {
    icon: MessageCircle,
    title: "Contato direto",
    text: "Fale com a GP pelo WhatsApp, sem intermediários, e tire suas dúvidas com quem vai atender você.",
  },
];

export function Differentials() {
  return (
    <section id="diferenciais" className="relative scroll-mt-20 border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-36">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-10 bg-primary" />
              Diferenciais
            </p>
          </Reveal>
          <h2 className="section-title mt-6">
            <MaskedWords text="Confiança em" />{" "}
            <MaskedWords text="cada detalhe." delay={0.2} className="italic text-gold-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
              Negociar ouro e prata pede clareza. Na GP, você sabe com quem está falando e entende cada
              etapa.
            </p>
          </Reveal>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {items.map((item, i) => (
            <li key={item.title} className="bg-background">
              <Reveal delay={(i % 2) * 0.12} className="h-full">
                <div className="diff-card group relative h-full overflow-hidden p-8 sm:p-10">
                  <span className="flex size-14 items-center justify-center rounded-full border border-primary/35 text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <item.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-8 font-display text-3xl leading-tight text-foreground">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
