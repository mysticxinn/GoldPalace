import { motion } from "motion/react";
import { WHATSAPP_LINK } from "@/lib/contact";
import { WhatsAppIcon } from "./icons";
import { EASE } from "./motion";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a GP no WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 3 }}
      className="group fixed right-4 bottom-4 z-40 flex items-center sm:right-7 sm:bottom-7"
    >
      <span className="mr-3 hidden translate-x-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium tracking-wide text-foreground opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Fale com a GP
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-(--shadow-whatsapp) transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-95 sm:size-16">
        <span aria-hidden className="whatsapp-pulse absolute inset-0 rounded-full bg-whatsapp" />
        <WhatsAppIcon className="relative size-7 sm:size-8" />
      </span>
    </motion.a>
  );
}
