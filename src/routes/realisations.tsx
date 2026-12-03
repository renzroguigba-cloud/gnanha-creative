import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/site";
import { CtaSection, PageHero, PortfolioSection } from "@/components/site/Sections";

export const Route = createFileRoute("/realisations")({
  head: () => pageHead("Réalisations de sites web et portfolios", "Découvrez les sites vitrines et portfolios réalisés par Gnanha Cadorelle Waldelle, avec leurs aperçus et liens directs.", "/realisations"),
  component: () => (
    <>
      <PageHero eyebrow="Portfolio" title="Mes réalisations" desc="Sites vitrines, portfolios et sites d'hôtellerie : chaque projet ci-dessous est en ligne — cliquez pour le visiter." />
      <PortfolioSection />
      <CtaSection />
    </>
  ),
});
