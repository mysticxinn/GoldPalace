import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { evaluationLink, sanitizeWeight } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { CtaLink } from "./CtaLink";
import { EASE, MaskedWords, Reveal } from "./motion";

const PIECES = ["Anel", "Aliança", "Corrente", "Pulseira", "Brincos", "Pingente", "Moeda", "Barra", "Outra peça"];
const KARATS = ["10k", "14k", "18k", "22k", "24k", "Não sei"];

function Choices({
  label,
  step,
  options,
  value,
  onChange,
}: {
  label: string;
  step: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div>
      <p id={id} className="flex items-baseline gap-4 font-display text-2xl text-foreground sm:text-3xl">
        <span className="font-sans text-xs font-semibold tracking-[0.24em] text-primary">{step}</span>
        {label}
      </p>
      <div role="radiogroup" aria-labelledby={id} className="mt-5 flex flex-wrap gap-2.5">
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option)}
              className={cn(
                "rounded-full border px-4 py-2.5 text-sm transition-all duration-300 ease-out active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                selected
                  ? "border-primary bg-primary font-semibold text-primary-foreground shadow-(--shadow-gold)"
                  : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Simulator() {
  const [piece, setPiece] = useState("");
  const [karat, setKarat] = useState("");
  const [weight, setWeight] = useState("");
  const weightId = useId();
  const ready = piece !== "" && karat !== "";
  const grams = weight.replace(/,$/, "");

  return (
    <section id="simulador" className="scroll-mt-20 border-y border-border bg-card/60">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-36">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">
              <span className="h-px w-10 bg-primary" />
              Simulador de avaliação
            </p>
          </Reveal>
          <h2 className="section-title mt-6">
            <MaskedWords text="Conte sobre" />{" "}
            <MaskedWords text="a sua peça." delay={0.2} className="italic text-gold-gradient" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">
              Informe o tipo de peça, a quilatagem e o peso aproximado. A GP recebe esses dados no
              WhatsApp e retorna com uma avaliação personalizada.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="flex flex-col gap-10 rounded-3xl border border-border bg-background p-7 sm:p-10">
            <Choices label="Tipo de peça" step="01" options={PIECES} value={piece} onChange={setPiece} />
            <Choices label="Quilatagem" step="02" options={KARATS} value={karat} onChange={setKarat} />

            <div>
              <label
                htmlFor={weightId}
                className="flex items-baseline gap-4 font-display text-2xl text-foreground sm:text-3xl"
              >
                <span className="font-sans text-xs font-semibold tracking-[0.24em] text-primary">03</span>
                Peso aproximado
              </label>
              <div className="mt-5 flex max-w-xs items-center gap-3 rounded-full border border-border px-5 transition-colors duration-300 focus-within:border-primary">
                <input
                  id={weightId}
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="Ex.: 12,5"
                  value={weight}
                  onChange={(event) => setWeight(sanitizeWeight(event.target.value))}
                  className="min-w-0 flex-1 bg-transparent py-3 text-base text-foreground outline-hidden placeholder:text-muted-foreground/60"
                />
                <span className="shrink-0 text-sm text-muted-foreground">gramas</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Não sabe o peso? Pode deixar em branco.</p>
            </div>

            <div className="border-t border-border pt-8">
              <AnimatePresence mode="wait" initial={false}>
                {ready ? (
                  <motion.div
                    key="ready"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-primary">
                      Sua peça
                    </p>
                    <p data-testid="resumo-peca" className="mt-3 font-display text-3xl leading-tight text-foreground">
                      {piece} · {karat}
                      {grams ? ` · ${grams} g` : ""}
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      O valor é informado pela GP no atendimento, após conhecer a sua peça.
                    </p>
                    <CtaLink href={evaluationLink({ piece, karat, weight })} className="mt-7 w-full sm:w-auto">
                      Receber avaliação no WhatsApp
                    </CtaLink>
                  </motion.div>
                ) : (
                  <motion.p
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    Escolha o tipo de peça e a quilatagem para solicitar a sua avaliação personalizada.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
