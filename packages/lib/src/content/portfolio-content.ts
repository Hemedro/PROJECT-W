import type { PortfolioEntry } from "@project-w/types";

export const portfolioEntries: PortfolioEntry[] = [
  {
    slug: "atelier-noir-commerce",
    title: "Atelier Noir Commerce",
    category: "Luxury Commerce Experience",
    summary:
      "A cinematic storefront and editorial commerce system for a premium fashion label entering global markets.",
    clientType: "Luxury retail brand",
    services: ["Strategy", "Experience design", "Engineering"],
    outcome: "Elevated digital positioning and a launch-ready commerce experience.",
    detailStatus: "preview-ready"
  },
  {
    slug: "auric-capital-launch",
    title: "Auric Capital Launch",
    category: "Investor-facing Digital Presence",
    summary:
      "A minimal, high-trust web presence for a finance brand that needed enterprise confidence without corporate stiffness.",
    clientType: "Investment firm",
    services: ["Brand translation", "Web platform", "Performance optimization"],
    outcome: "Clearer positioning for high-value stakeholders and partners.",
    detailStatus: "preview-ready"
  },
  {
    slug: "vela-ai-showcase",
    title: "Vela AI Showcase",
    category: "Product Storytelling Site",
    summary:
      "A bold narrative-driven website that translated complex product capability into an executive-friendly digital story.",
    clientType: "B2B technology company",
    services: ["Messaging", "Interactive design", "Front-end engineering"],
    outcome: "Stronger product perception and better conversion into demos.",
    detailStatus: "preview-ready"
  }
];

export function getPortfolioEntry(slug: string) {
  return portfolioEntries.find((entry) => entry.slug === slug);
}
