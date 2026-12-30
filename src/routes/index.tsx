import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Differentials } from "@/components/landing/Differentials";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { IdleGold } from "@/components/landing/IdleGold";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Intro } from "@/components/landing/Intro";
import { Showcase } from "@/components/landing/Showcase";
import { Simulator } from "@/components/landing/Simulator";
import { Services } from "@/components/landing/Services";
import { WhatsAppFloat } from "@/components/landing/WhatsAppFloat";
import { INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/contact";

const TITLE = "GP Compro Ouro | Compra e venda de ouro e prata em Canoas - RS";
const DESCRIPTION =
  "Compra e venda de ouro e prata em Canoas - RS. Transparência, avaliação cuidadosa e atendimento personalizado. Fale com a GP pelo WhatsApp.";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GP Compro Ouro",
  alternateName: "Gold Palace Compro Ouro",
  description: DESCRIPTION,
  telephone: `+${WHATSAPP_NUMBER}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Canoas",
    addressRegion: "RS",
    addressCountry: "BR",
  },
  areaServed: "Canoas - RS",
  sameAs: [INSTAGRAM_URL],
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "geo.region", content: "BR-RS" },
      { name: "geo.placename", content: "Canoas" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <Header />
      <main>
        <Hero />
        <Services />
        <IdleGold />
        <Simulator />
        <Showcase />
        <Differentials />
        <HowItWorks />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </MotionConfig>
  );
}
