import { buildMetadata, getPageContent } from "@project-w/lib";
import { MarketingPage } from "../components/MarketingPage";

export const metadata = buildMetadata({
  title: "Project W | Premium Web Development Agency",
  description:
    "Premium web experiences for ambitious brands that need cinematic presence, enterprise quality, and sharper conversion.",
  path: "/"
});

export default function HomePage() {
  return <MarketingPage page={getPageContent("home")} />;
}
