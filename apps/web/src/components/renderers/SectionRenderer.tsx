import type { PageSection } from "@project-w/types";
import { FaqList } from "@project-w/ui";
import { ContactPanel } from "../contact/ContactPanel";
import { AboutNarrative } from "../page-sections/AboutNarrative";
import { CtaFooter } from "../page-sections/CtaFooter";
import { DifferentiationBlock } from "../page-sections/DifferentiationBlock";
import { HomeHero } from "../page-sections/HomeHero";
import { PortfolioGrid } from "../page-sections/PortfolioGrid";
import { ProcessMethodology } from "../page-sections/ProcessMethodology";
import { ProofStrip } from "../page-sections/ProofStrip";
import { ServicePillars } from "../page-sections/ServicePillars";

export function SectionRenderer({ section }: { section: PageSection }) {
  switch (section.type) {
    case "hero":
      return <HomeHero section={section} />;
    case "metrics":
      return <ProofStrip section={section} />;
    case "narrative":
      return <AboutNarrative section={section} />;
    case "services":
      return <ServicePillars section={section} />;
    case "projects":
      return <PortfolioGrid section={section} />;
    case "process":
      return <ProcessMethodology section={section} />;
    case "faq":
      return <FaqList section={section} />;
    case "cta":
      return <CtaFooter section={section} />;
    case "contact":
      return <ContactPanel section={section} />;
    default:
      return null;
  }
}
