import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/site";
import { PageHero } from "@/components/site/Sections";
import { ContactSection } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact — Votre site web ou portfolio", "Contactez Gnanha Cadorelle Waldelle par WhatsApp, e-mail ou le formulaire pour votre site vitrine, portfolio ou boutique catalogue WhatsApp.", "/contact"),
  component: () => (
    <>
      <PageHero eyebrow="Contact" title="Démarrons votre projet" desc="Décrivez votre besoin, je vous réponds rapidement avec une proposition adaptée." />
      <ContactSection />
    </>
  ),
});
