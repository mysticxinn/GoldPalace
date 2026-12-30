import { motion } from "motion/react";
import { EASE, MaskedWords, Reveal } from "./motion";

const steps = [
  {
    title: "Entre em contato",
    text: "Chame a GP no WhatsApp e conte se você quer vender ou comprar ouro e prata.",
  },
  {
    title: "Conheça as condições",
    text: "Receba as informações da avaliação ou dos produtos disponíveis, com tudo explicado.",
  },
  {
    title: "Negocie",
    text: "Com as condições claras, você decide e conclui a negociação com tranquilidade.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-8 lg:py-36">
      <div className="max-w-3xl">
        <Reveal>
          <p className="eyebrow">
            <span className="h-px w-10 bg-primary" />
            Como funciona
          </p>
        </Reveal>
        <h2 className="section-title mt-6">
          <MaskedWords text="Simples, em" />{" "}
          <MaskedWords text="três etapas." delay={0.2} className="italic text-gold-gradient" />
        </h2>
      </div>

      <div className="relative mt-16 lg:mt-24">
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -120px 0px" }}
          transition={{ duration: 1.6, ease: EASE }}
          className="absolute top-0 right-0 left-0 hidden h-px origin-left bg-(image:--gradient-gold) lg:block"
        />
        <ol className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.18}>
                <div className="group relative border-t border-border pt-8 lg:border-t-0 lg:pt-12">
                  <span
                    aria-hidden
                    className="absolute -top-[5px] left-0 hidden size-[11px] rounded-full bg-primary shadow-(--shadow-gold) lg:block"
                  />
                  <span className="block font-display text-7xl leading-none text-gold-gradient transition-transform duration-700 ease-out group-hover:-translate-y-1 sm:text-8xl">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 font-display text-3xl text-foreground sm:text-4xl">{step.title}</h3>
                  <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
