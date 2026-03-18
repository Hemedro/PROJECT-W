# Contract: Route Structure

## Purpose

Define the public route contract for the initial marketing site and the expansion paths reserved by the architecture.

## Launch Routes

| Route | Purpose |
|-------|---------|
| `/` | Establish premium positioning and guide visitors deeper into the funnel |
| `/services` | Explain service pillars, outcomes, and fit |
| `/portfolio` | Present curated project proof |
| `/portfolio/[slug]` | Dedicated project detail page for each launch showcase entry |
| `/process` | Explain methodology and reduce perceived delivery risk |
| `/about` | Reinforce story, standards, and credibility |
| `/contact` | Capture structured qualified inquiries |

## Route Rules

- Every launch route must have a distinct narrative purpose and metadata identity.
- Every CTA target in structured content must resolve to a valid route or anchor.
- Every launch portfolio entry must have a matching detail route.
- Navigation labels must remain consistent across header, footer, and internal references.

## Reserved Expansion Paths

| Route Pattern | Intended Future Use |
|---------------|---------------------|
| `/insights/[slug]` | Editorial or authority-building content |
| `/legal/*` | Legal, privacy, and compliance pages |
| metadata routes | Sitemap, robots, and social preview support |

## Non-Goals

- No client portal routes
- No admin routes
- No authenticated areas in the initial foundation
