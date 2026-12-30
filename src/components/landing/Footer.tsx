import { MapPin } from "lucide-react";
import logo from "@/assets/logo-gp.png.asset.json";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, LOCATION, PHONE_DISPLAY, WHATSAPP_LINK } from "@/lib/contact";
import { InstagramIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={logo.url}
            alt="GP Compro Ouro — Gold Palace"
            width={72}
            height={72}
            loading="lazy"
            className="size-[72px] shrink-0 rounded-full"
          />
          <div className="min-w-0">
            <p className="font-display text-2xl text-foreground">GP Compro Ouro</p>
            <p className="mt-1 text-sm text-muted-foreground">Compra e venda de ouro e prata</p>
          </div>
        </div>

        <ul className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-10">
          <li className="flex items-center gap-3">
            <MapPin className="size-4 shrink-0 text-primary" strokeWidth={1.5} />
            {LOCATION}
          </li>
          <li>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors duration-300 hover:text-primary"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-primary" />
              {PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-colors duration-300 hover:text-primary"
            >
              <InstagramIcon className="size-4 shrink-0 text-primary" />
              {INSTAGRAM_HANDLE}
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} GP Compro Ouro · {LOCATION}
        </p>
      </div>
    </footer>
  );
}
