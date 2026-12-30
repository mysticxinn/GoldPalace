import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo-gp.png.asset.json";
import { WHATSAPP_LINK } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { EASE } from "./motion";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#simulador", label: "Avaliação" },
  { href: "#vitrine", label: "Vitrine" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.5 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,padding] duration-500",
          scrolled || open
            ? "border-border bg-background/80 py-3 backdrop-blur-xl"
            : "border-transparent py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#topo" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
            <img
              src={logo.url}
              alt="GP Compro Ouro — Gold Palace"
              width={48}
              height={48}
              className="size-11 shrink-0 rounded-full sm:size-12"
            />
            <span className="truncate font-display text-xl leading-none tracking-wide text-foreground">
              GP <span className="text-gold-gradient">Compro Ouro</span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#simulador"
              onClick={() => setOpen(false)}
              className="hidden items-center rounded-full bg-(image:--gradient-gold) px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground shadow-(--shadow-gold) transition-all duration-500 hover:-translate-y-0.5 hover:shadow-(--shadow-gold-strong) active:scale-[0.97] sm:inline-flex"
            >
              Avaliar meu ouro
            </a>
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="relative flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-foreground transition-transform duration-500",
                  open ? "rotate-45" : "-translate-y-1.5",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-foreground transition-transform duration-500",
                  open ? "-rotate-45" : "translate-y-1.5",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-background px-8 lg:hidden"
          >
            <nav aria-label="Menu" className="flex flex-col gap-2">
              {links.map((link, i) => (
                <span key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.2 + i * 0.08 }}
                    className="block py-2 font-display text-[2.6rem] leading-tight text-foreground"
                  >
                    {link.label}
                  </motion.a>
                </span>
              ))}
            </nav>
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
              className="mt-12 inline-flex items-center gap-3 self-start rounded-full bg-(image:--gradient-gold) px-7 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground"
            >
              <WhatsAppIcon className="size-4" />
              Falar no WhatsApp
            </motion.a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
