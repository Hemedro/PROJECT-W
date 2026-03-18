import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../../components/MarketingPage";

export const metadata = buildMetadata({
  title: "About | Project W",
  description:
    "Learn about Project W, the agency philosophy behind the work, and the standards guiding each engagement.",
  path: "/about"
});

export default function AboutPage() {
  return <MarketingPage page={getPageContent("about")} />;
}
