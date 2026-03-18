import type { PageContent } from "@project-w/types";
import { portfolioEntries } from "./portfolio-content";

export const sitePages = {
  home: {
    slug: "/",
    title: "Premium Web Experiences for Brands With Ambition",
    description:
      "Project W designs and builds cinematic, high-performance websites for ambitious brands that need enterprise-grade execution.",
    sections: [
      {
        id: "home-hero",
        type: "hero",
        eyebrow: "Premium Web Development Agency",
        title: "We build digital experiences that make premium brands feel inevitable.",
        description:
          "Project W partners with ambitious teams to craft bold, high-performance websites that turn credibility into conversion.",
        primaryCta: { label: "Start Your Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "View Our Work", href: "/portfolio", variant: "secondary" },
        highlights: [
          "Cinematic presentation with enterprise-grade execution",
          "Designed for high-value launches, rebrands, and growth moments",
          "Built to impress buyers, investors, and decision-makers"
        ]
      },
      {
        id: "home-proof",
        type: "metrics",
        items: [
          { value: "6 weeks", label: "Typical strategy-to-launch timeline for focused builds" },
          { value: "Senior-only", label: "Delivery model with direct strategic and technical ownership" },
          { value: "Selective", label: "Engagement approach designed for a small number of high-fit clients" }
        ]
      },
      {
        id: "home-difference",
        type: "narrative",
        eyebrow: "Why Project W",
        title: "Built to feel premium. Structured to perform like an enterprise product.",
        body:
          "We combine strategy, design craft, and front-end engineering into one cohesive delivery model so brands do not have to choose between polish and reliability.",
        points: [
          "Senior-led strategy and delivery",
          "Minimal surface area, high-caliber decisions",
          "Performance, accessibility, and polish treated as part of the brand"
        ]
      },
      {
        id: "home-cta",
        type: "cta",
        eyebrow: "Ready To Elevate",
        title: "If the next version of your brand needs to feel unmistakably premium, let’s build it properly.",
        description:
          "Share your goals, timeline, and scope. We will turn that into a sharp next-step conversation.",
        primaryCta: { label: "Start Your Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "See How We Work", href: "/process", variant: "secondary" }
      }
    ]
  },
  services: {
    slug: "/services",
    title: "Services for High-Trust, High-Impact Web Presence",
    description: "Explore Project W service pillars spanning strategy, design systems, development, and launch execution.",
    sections: [
      {
        id: "services-hero",
        type: "hero",
        eyebrow: "Services",
        title: "Focused service pillars for brands that need precision and presence.",
        description:
          "Our engagements are built around clarity, trust, and digital execution that can hold premium positioning under scrutiny.",
        primaryCta: { label: "Start Your Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "View Our Work", href: "/portfolio", variant: "secondary" },
        highlights: [
          "Positioning-led website strategy",
          "Premium UI systems and responsive delivery",
          "Scalable architecture for future growth"
        ]
      },
      {
        id: "services-grid",
        type: "services",
        eyebrow: "Service Pillars",
        title: "Designed around real business moments, not generic deliverables.",
        items: [
          {
            title: "Launch and Rebrand Sites",
            description: "For companies entering a new chapter and needing a site that reflects it decisively.",
            outcomes: ["Sharper first impression", "Stronger narrative control", "Executive-ready polish"]
          },
          {
            title: "Conversion-Focused Marketing Platforms",
            description: "For teams that need a brand site that also works as an active sales asset.",
            outcomes: ["Clearer CTA pathways", "Better-qualified leads", "More consistent page systems"]
          },
          {
            title: "Premium Front-End Implementation",
            description: "For brands that need refined motion, strong performance, and production-ready engineering.",
            outcomes: ["Responsive quality", "Accessible interactions", "Maintainable technical foundation"]
          }
        ]
      }
    ]
  },
  portfolio: {
    slug: "/portfolio",
    title: "Selected Portfolio",
    description:
      "A curated portfolio of premium web experiences spanning launch sites, commerce, and product storytelling.",
    sections: [
      {
        id: "portfolio-hero",
        type: "hero",
        eyebrow: "Portfolio",
        title: "A selective body of work shaped for brands that expect digital excellence.",
        description:
          "We keep the portfolio focused. Each project shown here reflects the level of taste, rigor, and strategic clarity we bring to engagements.",
        primaryCta: { label: "Discuss A Similar Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "See Our Process", href: "/process", variant: "secondary" },
        highlights: ["Curated, not crowded", "Built to communicate capability quickly", "Structured for future case-study expansion"]
      },
      {
        id: "portfolio-projects",
        type: "projects",
        eyebrow: "Featured Work",
        title: "Each entry balances craft, clarity, and business impact.",
        items: portfolioEntries
      }
    ]
  },
  process: {
    slug: "/process",
    title: "A Clear Process for Premium Website Delivery",
    description:
      "See how Project W approaches strategy, design, engineering, and launch for premium web engagements.",
    sections: [
      {
        id: "process-hero",
        type: "hero",
        eyebrow: "Process",
        title: "A process designed to make ambitious work feel calm, structured, and dependable.",
        description:
          "We keep momentum high by turning strategy, design, and build into one coherent operating rhythm.",
        primaryCta: { label: "Start Your Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "View Our Work", href: "/portfolio", variant: "secondary" },
        highlights: ["Clear milestones and expectations", "Premium design without operational chaos", "Enterprise-quality delivery discipline"]
      },
      {
        id: "process-method",
        type: "process",
        eyebrow: "Methodology",
        title: "From strategic framing to launch refinement.",
        steps: [
          { title: "Discovery", description: "Clarify business goals, audience, offer, and the highest-leverage site narrative." },
          { title: "Direction", description: "Set the visual and content direction with premium, conversion-aware decisions." },
          { title: "Systemization", description: "Translate the brand into reusable components, section patterns, and a scalable architecture." },
          { title: "Delivery", description: "Build, test, and polish the site with performance, accessibility, and responsiveness as first-class concerns." }
        ]
      }
    ]
  },
  about: {
    slug: "/about",
    title: "About Project W",
    description: "Meet the thinking behind Project W and the standards that shape every client engagement.",
    sections: [
      {
        id: "about-hero",
        type: "hero",
        eyebrow: "About",
        title: "A modern agency model built for brands that care how digital quality feels.",
        description:
          "Project W exists for companies that need more than a functional site. They need a digital presence that carries business weight.",
        primaryCta: { label: "Start Your Project", href: "/contact", variant: "primary" },
        secondaryCta: { label: "See Our Process", href: "/process", variant: "secondary" },
        highlights: ["Senior-led thinking and delivery", "A small, high-caliber engagement model", "Premium craft backed by technical discipline"]
      },
      {
        id: "about-story",
        type: "narrative",
        eyebrow: "Story",
        title: "We built this model for clients who want sharper decisions and fewer layers.",
        body:
          "Project W is shaped around direct collaboration, strategic clarity, and the belief that premium brands deserve websites with the same care they put into the rest of the business.",
        points: ["No bloated handoffs", "No visual polish without structural rigor", "No generic agency language"]
      }
    ]
  },
  contact: {
    slug: "/contact",
    title: "Start Your Project",
    description:
      "Contact Project W to discuss a premium website, redesign, or launch-ready digital experience.",
    sections: [
      {
        id: "contact-hero",
        type: "hero",
        eyebrow: "Contact",
        title: "Tell us what you’re building, what needs to change, and what success needs to look like.",
        description:
          "The inquiry form is designed to create a more useful first conversation by gathering the business context upfront.",
        primaryCta: { label: "Begin Inquiry", href: "#inquiry-form", variant: "primary" },
        secondaryCta: { label: "View Our Work", href: "/portfolio", variant: "secondary" },
        highlights: [
          "Structured qualification for serious projects",
          "Response expectations are clear",
          "Designed for efficient, high-context conversations"
        ]
      },
      {
        id: "contact-panel",
        type: "contact",
        eyebrow: "Best Fit",
        title: "Ideal for teams with a meaningful launch, redesign, or growth moment ahead.",
        description:
          "We prioritize projects where digital quality materially affects perception, trust, or conversion.",
        idealFor: [
          "Founders preparing for a new stage of growth",
          "Marketing teams repositioning a premium offer",
          "Product companies translating complexity into a stronger story"
        ]
      }
    ]
  }
} satisfies Record<string, PageContent>;

export function getPageContent(key: keyof typeof sitePages) {
  return sitePages[key];
}
