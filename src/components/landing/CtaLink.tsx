import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "group/cta relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] transition-all duration-500 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const variants = {
  gold: "bg-(image:--gradient-gold) text-primary-foreground shadow-(--shadow-gold) hover:-translate-y-0.5 hover:shadow-(--shadow-gold-strong)",
  outline:
    "border border-primary/45 bg-background/30 text-foreground backdrop-blur-sm hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10",
} as const;

/** WhatsApp call-to-action link with a light sweep and arrow microinteraction. */
export function CtaLink({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  // In-page anchors stay in the same tab; WhatsApp opens in a new one.
  const external = !href.startsWith("#");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], className)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-2/3 w-1/2 -skew-x-12 bg-foreground/25 blur-md transition-[left] duration-700 ease-out group-hover/cta:left-[130%]"
      />
      <span className="relative">{children}</span>
      <ArrowUpRight
        aria-hidden
        className="relative size-4 transition-transform duration-500 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
      />
    </a>
  );
}
