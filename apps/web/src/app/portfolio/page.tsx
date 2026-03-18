import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../../components/MarketingPage";

export const metadata = buildMetadata({
  title: "Portfolio | Project W",
  description:
    "Review selected Project W work across premium commerce, product storytelling, and high-trust digital launches.",
  path: "/portfolio"
});

export default function PortfolioPage() {
  return <MarketingPage page={getPageContent("portfolio")} />;
}
