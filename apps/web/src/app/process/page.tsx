import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../../components/MarketingPage";

export const metadata = buildMetadata({
  title: "Process | Project W",
  description:
    "See how Project W structures strategy, design, engineering, and launch for premium website engagements.",
  path: "/process"
});

export default function ProcessPage() {
  return <MarketingPage page={getPageContent("process")} />;
}
