import type { PageContent } from "@project-w/types";
import { SectionRenderer } from "./renderers/SectionRenderer";

export function MarketingPage({ page }: { page: PageContent }) {
  return <>{page.sections.map((section) => <SectionRenderer key={section.id} section={section} />)}</>;
}
