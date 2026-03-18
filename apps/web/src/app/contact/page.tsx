import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../../components/MarketingPage";

export const metadata = buildMetadata({
  title: "Contact | Project W",
  description:
    "Start a structured inquiry with Project W for a premium launch, redesign, or high-impact web experience.",
  path: "/contact"
});

export default function ContactPage() {
  return <MarketingPage page={getPageContent("contact")} />;
}
