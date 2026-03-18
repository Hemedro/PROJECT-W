# Implementation Plan: Premium Agency Website Foundation

**Branch**: `001-premium-agency-foundation` | **Date**: 2026-03-17 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-premium-agency-foundation/spec.md`

## Summary

Build a premium marketing-site foundation for a high-end web development agency using a monorepo with `apps/web` and shared packages for UI, config, lib, and types. The implementation should prioritize a content-driven Next.js architecture, a dark luxury design system, inquiry-first conversion flow, launch-ready portfolio detail pages, and balanced premium performance that preserves motion and polish without sacrificing responsiveness or accessibility.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 22.x  
**Primary Dependencies**: Next.js App Router, React 19, Tailwind CSS, Framer Motion, React Hook Form, Zod, pnpm workspaces, Turborepo  
**Storage**: N/A for Phase 1 runtime storage; structured content files in-repo with hybrid CMS-ready models  
**Testing**: Vitest, React Testing Library, Playwright, TypeScript type checking  
**Target Platform**: Modern evergreen browsers across desktop and mobile  
**Project Type**: Web application in a frontend-focused monorepo  
**Performance Goals**: Fast first paint on marketing pages, smooth 60 fps-feeling motion on capable devices, and sub-3-minute inquiry completion  
**Constraints**: Inquiry-first funnel, moderate qualification, balanced premium performance, accessibility-first interactions, reusable content architecture, future-ready portfolio detail pages  
**Scale/Scope**: 1 Next.js marketing app, 4 shared packages, 6 primary routes, portfolio listing plus detail pages, and future expansion into editorial and growth pages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The current constitution file at `.specify/memory/constitution.md` is still an unfilled template with placeholder tokens, so there are no enforceable project-specific governance rules to validate against.

Gate status:
- PASS with warning: no ratified constitution constraints are available
- Operational assumption: use the approved feature spec and clarified decisions as the effective source of truth
- Complexity rule for this plan: prefer the simplest structure that still supports shared UI, structured content, and future portfolio/editorial scale

Post-design re-check:
- PASS with the same warning
- No plan artifact conflicts with the clarified feature specification

## Project Structure

### Documentation (this feature)

```text
specs/001-premium-agency-foundation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── inquiry-flow.md
│   └── route-structure.md
└── tasks.md
```

### Source Code (repository root)

```text
apps/
└── web/
    ├── public/
    └── src/
        ├── app/
        │   ├── about/
        │   ├── contact/
        │   ├── portfolio/
        │   │   └── [slug]/
        │   ├── process/
        │   └── services/
        ├── components/
        │   ├── contact/
        │   ├── layouts/
        │   ├── page-sections/
        │   └── renderers/
        ├── lib/
        └── styles/
packages/
├── config/
│   ├── eslint/
│   └── typescript/
├── lib/
│   └── src/
│       ├── content/
│       ├── seo/
│       └── theme/
├── types/
│   └── src/
└── ui/
    └── src/
        ├── components/
        │   ├── compositions/
        │   └── primitives/
        └── lib/
tooling/
```

**Structure Decision**: Use a single production web app in `apps/web` with four shared packages: `ui` for reusable presentation, `types` for domain models, `lib` for content/SEO/theme helpers, and `config` for workspace standards. This matches the clarified monorepo preference while keeping room for future CMS integration and additional apps later.

## Complexity Tracking

No constitution violations are currently enforceable because the constitution has not been ratified yet.
