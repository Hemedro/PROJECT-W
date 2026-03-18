# Research: Premium Agency Website Foundation

## Decision: Use a focused monorepo with `apps/web` plus `packages/ui`, `packages/config`, `packages/lib`, and `packages/types`

**Rationale**: This is the smallest structure that still gives the project clean separation for shared UI, design/content utilities, and reusable domain types. It supports future scale without forcing extra apps or overly granular packages too early.

**Alternatives considered**:
- Single-app repo: simpler initially, but weaker separation for reusable design system and content models
- Larger package split with dedicated `seo`, `design-system`, and `content` packages: more explicit boundaries, but unnecessary overhead for the current scope

## Decision: Use Next.js App Router with content-driven page composition

**Rationale**: The feature is a premium marketing site with multiple primary pages, future portfolio detail pages, and eventual long-form content growth. App Router supports route-driven SEO, metadata, nested layouts, and future content surfaces cleanly.

**Alternatives considered**:
- Static-only page components without a content model: faster to start, but creates duplication and makes future content growth harder
- Fully CMS-driven rendering from day one: flexible, but adds delivery complexity before launch content scale exists

## Decision: Use a hybrid content model with curated core pages and structured portfolio growth

**Rationale**: The clarified spec explicitly favors high control over core brand messaging while keeping portfolio and future authority content ready for structured management later. In-repo structured content models satisfy launch needs and leave a clean path to hybrid CMS adoption.

**Alternatives considered**:
- All content in code forever: excellent control, poor operational flexibility as proof and editorial content grows
- CMS-first for all content: flexible, but too heavy for the current foundation-first phase

## Decision: Build an inquiry-first funnel with moderate qualification

**Rationale**: Premium agency positioning benefits from better lead quality rather than maximum lead volume. Moderate qualification collects enough context to improve fit and sales efficiency without making the agency feel cold or inaccessible.

**Alternatives considered**:
- Direct scheduling first: faster path, but weaker qualification and less control over fit
- Strict gating: stronger filtering, but riskier for perceived accessibility and conversion

## Decision: Launch portfolio previews plus dedicated detail-page architecture

**Rationale**: The site needs proof depth and future SEO value at launch, but not every project must be a full case study immediately. Dedicated detail pages let the architecture support richer stories over time without rework.

**Alternatives considered**:
- Listing-only portfolio: simpler, but weaker proof and less future-ready
- Full case studies for every launch project: strong depth, but too content-heavy for the initial foundation phase

## Decision: Use a token-led dark luxury visual system with disciplined motion

**Rationale**: The brand direction requires a premium dark aesthetic, bold typography, and cinematic restraint. Centralized theme primitives and shared UI components make those decisions reusable and easier to maintain.

**Alternatives considered**:
- Page-specific styling: allows rapid experimentation, but creates visual drift
- Generic design-system defaults: more standard, but unlikely to deliver the desired premium distinctiveness

## Decision: Target balanced premium performance instead of maximal visual effects

**Rationale**: The clarified performance direction favors richness with discipline. That means responsive media handling, restrained animation, progressive enhancement, and reduced-motion support rather than effect-heavy experiences that feel slow.

**Alternatives considered**:
- Visual-first with heavier effects: stronger spectacle, but higher risk to usability and performance
- Minimalist performance-first approach: faster, but may underdeliver on premium brand perception

## Decision: Plan testing around type safety, component behavior, and end-to-end page flow

**Rationale**: The highest-value risks are broken content rendering, degraded responsive behavior, regressions in the inquiry flow, and route/metadata drift. A mix of type checks, component tests, and end-to-end route coverage addresses those efficiently.

**Alternatives considered**:
- End-to-end tests only: broad coverage, but slower feedback and weaker component-level diagnosis
- Unit tests only: good isolation, but insufficient confidence for a marketing site with route and composition concerns
