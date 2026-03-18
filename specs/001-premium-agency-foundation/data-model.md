# Data Model: Premium Agency Website Foundation

## Overview

The foundation uses structured in-repo content models that can later be mirrored into a hybrid CMS. The core domain centers on pages, reusable sections, portfolio entries, and inquiry submissions.

## Entities

### Page

**Purpose**: Represents a top-level route with business intent, SEO identity, and a sequence of reusable sections.

**Fields**:
- `slug`: canonical route path
- `title`: page title used for on-page hierarchy and metadata
- `description`: summary for metadata and supporting copy
- `sections`: ordered collection of section references or section objects
- `primaryCtaLabel`: optional page-level CTA override
- `primaryCtaHref`: optional page-level CTA target override

**Relationships**:
- One Page has many Sections

### Section

**Purpose**: Reusable content block that can render on one or more pages with consistent composition patterns.

**Fields**:
- `id`: unique stable identifier
- `type`: section kind such as hero, metrics, services, projects, process, narrative, FAQ, CTA, or contact
- `eyebrow`: short positioning label
- `title`: main section headline
- `description` or `body`: supporting copy depending on section type
- `items`: optional repeated content collection for cards, metrics, FAQs, or tags
- `primaryCta`: optional CTA object
- `secondaryCta`: optional CTA object

**Validation rules**:
- `id` must be unique within a page
- `type` must map to a supported renderer
- section-specific fields must be present for the chosen `type`

### CTA

**Purpose**: Represents a conversion or navigation prompt embedded in a page or section.

**Fields**:
- `label`: user-facing copy
- `href`: destination
- `variant`: primary, secondary, or tertiary

**Validation rules**:
- Primary CTA labels must align with inquiry-first strategy
- CTA destination must resolve to a valid route or anchor

### Service Pillar

**Purpose**: Structured description of a core agency offer.

**Fields**:
- `title`: offering name
- `description`: concise explanation
- `outcomes`: list of client-relevant results
- `fitNotes`: optional statements about ideal fit

### Portfolio Entry

**Purpose**: Showcase record used in the portfolio index and project detail pages.

**Fields**:
- `slug`: unique route key for `/portfolio/[slug]`
- `title`: project or placeholder case-study title
- `category`: classification such as commerce, launch, or product storytelling
- `summary`: short narrative framing
- `clientType`: broad client descriptor
- `services`: list of relevant service pillars
- `outcome`: business or perception outcome statement
- `detailStatus`: preview-ready or case-study-expanded

**Relationships**:
- Portfolio Entry appears inside Projects Sections
- Portfolio Entry maps to one portfolio detail route

**Validation rules**:
- `slug` must be unique
- `summary` must be short enough for card usage
- detail page must exist for each launch entry

### Lead Submission

**Purpose**: Structured inquiry payload collected from the Contact page.

**Fields**:
- `name`
- `email`
- `company`
- `projectType`
- `goals`
- `timeline`
- `budgetRange`
- `scopeNotes`

**Validation rules**:
- Required fields: `name`, `email`, `company`, `projectType`, `goals`, `timeline`, `budgetRange`
- Validation should favor moderate qualification, not hard exclusion

**State transitions**:
- `draft`: user is filling the form
- `submitted`: user completes a valid inquiry
- `qualified`: internal follow-up determines fit
- `declined` or `scheduled`: outcome after review

## Rendering Model

- Page content is assembled from ordered Sections
- Each Section type maps to a specific renderer in `apps/web`
- Shared UI primitives in `packages/ui` support consistent presentation
- `packages/types` owns the canonical TypeScript shapes
- `packages/lib` owns content, SEO, and theme helpers that operate on those shapes

## Future Expansion

- Add case-study-only fields to Portfolio Entry when deeper proof is ready
- Add taxonomy models for industry, service mix, and proof category
- Add testimonial or trust module entities later without changing the base Page/Section relationship
- Mirror these models into a CMS schema when the hybrid content workflow is introduced
