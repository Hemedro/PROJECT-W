export type Cta = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "tertiary";
};

export type MetricItem = {
  value: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  outcomes: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PortfolioEntry = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  clientType: string;
  services: string[];
  outcome: string;
  detailStatus: "preview-ready" | "expanded";
};

export type HeroSection = {
  id: string;
  type: "hero";
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
  highlights: string[];
};

export type MetricsSection = {
  id: string;
  type: "metrics";
  items: MetricItem[];
};

export type NarrativeSection = {
  id: string;
  type: "narrative";
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
};

export type ServicesSection = {
  id: string;
  type: "services";
  eyebrow: string;
  title: string;
  items: ServiceItem[];
};

export type ProjectsSection = {
  id: string;
  type: "projects";
  eyebrow: string;
  title: string;
  items: PortfolioEntry[];
};

export type ProcessSection = {
  id: string;
  type: "process";
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
};

export type FaqSection = {
  id: string;
  type: "faq";
  eyebrow: string;
  title: string;
  items: FaqItem[];
};

export type CtaSection = {
  id: string;
  type: "cta";
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: Cta;
  secondaryCta?: Cta;
};

export type ContactSection = {
  id: string;
  type: "contact";
  eyebrow: string;
  title: string;
  description: string;
  idealFor: string[];
};

export type PageSection =
  | HeroSection
  | MetricsSection
  | NarrativeSection
  | ServicesSection
  | ProjectsSection
  | ProcessSection
  | FaqSection
  | CtaSection
  | ContactSection;

export type PageContent = {
  slug: string;
  title: string;
  description: string;
  sections: PageSection[];
};

export type LeadSubmission = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  goals: string;
  timeline: string;
  budgetRange: string;
  scopeNotes?: string;
};
