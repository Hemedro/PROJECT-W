import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../../components/MarketingPage";

export const metadata = buildMetadata({
  title: "Services | Project W",
  description:
    "Explore Project W service pillars for premium launches, redesigns, and high-impact marketing websites.",
  path: "/services"
});

export default function ServicesPage() {
  return <MarketingPage page={getPageContent("services")} />;
}
