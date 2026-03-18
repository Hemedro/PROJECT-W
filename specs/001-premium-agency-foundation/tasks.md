# Tasks: Premium Agency Website Foundation

**Input**: Design documents from `/specs/001-premium-agency-foundation/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: No dedicated test-authoring tasks are included in this task list because the feature spec did not explicitly require TDD. Validation and verification tasks are included in the final phase.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and workspace scaffolding

- [x] T001 Create root workspace files in `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `.gitignore`, and `tsconfig.base.json`
- [x] T002 Create the `apps/web` package scaffolding in `apps/web/package.json`, `apps/web/tsconfig.json`, `apps/web/next.config.ts`, `apps/web/postcss.config.mjs`, and `apps/web/next-env.d.ts`
- [x] T003 [P] Create shared package manifests and TypeScript configs in `packages/ui/package.json`, `packages/ui/tsconfig.json`, `packages/lib/package.json`, `packages/lib/tsconfig.json`, `packages/types/package.json`, `packages/types/tsconfig.json`, and `packages/config/package.json`
- [x] T004 [P] Add workspace documentation and package placeholders in `README.md`, `packages/config/typescript/base.json`, and `packages/config/eslint/README.md`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core architecture that MUST be complete before any user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Create canonical domain types for pages, sections, CTAs, portfolio entries, and lead submissions in `packages/types/src/index.ts`
- [x] T006 [P] Implement shared content, SEO, and theme helpers in `packages/lib/src/index.ts`, `packages/lib/src/content/site-content.ts`, `packages/lib/src/seo/metadata.ts`, and `packages/lib/src/theme/navigation.ts`
- [x] T007 [P] Implement shared UI utility helpers and primitive components in `packages/ui/src/lib/cn.ts`, `packages/ui/src/components/primitives/Button.tsx`, `packages/ui/src/components/primitives/Container.tsx`, `packages/ui/src/components/primitives/Eyebrow.tsx`, and `packages/ui/src/components/primitives/SectionShell.tsx`
- [x] T008 [P] Implement shared composition components in `packages/ui/src/components/compositions/PageHero.tsx`, `packages/ui/src/components/compositions/MetricStrip.tsx`, `packages/ui/src/components/compositions/NarrativeBlock.tsx`, `packages/ui/src/components/compositions/ServicesGrid.tsx`, `packages/ui/src/components/compositions/ProjectsGrid.tsx`, `packages/ui/src/components/compositions/ProcessTimeline.tsx`, `packages/ui/src/components/compositions/FaqList.tsx`, `packages/ui/src/components/compositions/CallToAction.tsx`, `packages/ui/src/components/compositions/SiteHeader.tsx`, and `packages/ui/src/components/compositions/SiteFooter.tsx`
- [x] T009 Create the shared package export surface in `packages/ui/src/index.ts` and `packages/lib/src/index.ts`
- [x] T010 Implement web app global styling and root shell in `apps/web/src/app/globals.css` and `apps/web/src/app/layout.tsx`
- [x] T011 Implement section rendering infrastructure in `apps/web/src/components/MarketingPage.tsx` and supporting files under `apps/web/src/components/renderers/`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Understand the Agency Offer Quickly (Priority: P1) 🎯 MVP

**Goal**: Deliver a Home page that clearly communicates the premium agency offer, audience fit, and inquiry-first next step within the first page view

**Independent Test**: A first-time visitor can load `/`, understand what the agency does, who it serves, and where to go next without visiting any other route

### Implementation for User Story 1

- [x] T012 [P] [US1] Model Home page content and core trust sections in `packages/lib/src/content/site-content.ts`
- [x] T013 [P] [US1] Create Home-specific page section components in `apps/web/src/components/page-sections/HomeHero.tsx`, `apps/web/src/components/page-sections/ProofStrip.tsx`, and `apps/web/src/components/page-sections/DifferentiationBlock.tsx`
- [x] T014 [US1] Implement the Home route and metadata in `apps/web/src/app/page.tsx`
- [x] T015 [US1] Add global marketing navigation and footer composition wiring in `apps/web/src/app/layout.tsx` and `packages/ui/src/components/compositions/SiteHeader.tsx`
- [x] T016 [US1] Add the inquiry-first CTA band and homepage narrative flow in `apps/web/src/components/page-sections/CtaFooter.tsx` and `packages/lib/src/content/site-content.ts`

**Checkpoint**: User Story 1 should be independently functional at `/`

---

## Phase 4: User Story 2 - Evaluate Capability and Fit (Priority: P2)

**Goal**: Deliver the supporting marketing pages that let prospects assess services, proof, process, and agency credibility

**Independent Test**: A prospect can navigate `/services`, `/portfolio`, `/portfolio/[slug]`, `/process`, and `/about` and gain a clear picture of capability, methodology, and fit without using the Contact page

### Implementation for User Story 2

- [x] T017 [P] [US2] Model Services, Portfolio, Process, and About page content in `packages/lib/src/content/site-content.ts`
- [x] T018 [P] [US2] Add portfolio entry data and project detail content helpers in `packages/lib/src/content/portfolio-content.ts`
- [x] T019 [P] [US2] Create supporting page section components in `apps/web/src/components/page-sections/ServicePillars.tsx`, `apps/web/src/components/page-sections/PortfolioGrid.tsx`, `apps/web/src/components/page-sections/ProcessMethodology.tsx`, and `apps/web/src/components/page-sections/AboutNarrative.tsx`
- [x] T020 [US2] Implement the Services route in `apps/web/src/app/services/page.tsx`
- [x] T021 [US2] Implement the Portfolio listing route in `apps/web/src/app/portfolio/page.tsx`
- [x] T022 [US2] Implement the Portfolio detail route and slug handling in `apps/web/src/app/portfolio/[slug]/page.tsx`
- [x] T023 [US2] Implement the Process route in `apps/web/src/app/process/page.tsx`
- [x] T024 [US2] Implement the About route in `apps/web/src/app/about/page.tsx`
- [x] T025 [US2] Wire page-level metadata and canonical route mapping in `packages/lib/src/seo/metadata.ts` and route files under `apps/web/src/app/`

**Checkpoint**: User Stories 1 and 2 should both work independently, and every launch portfolio entry should resolve to a detail page

---

## Phase 5: User Story 3 - Submit a Qualified Inquiry (Priority: P3)

**Goal**: Deliver the inquiry-first Contact experience with moderate qualification and a stable lead submission contract

**Independent Test**: A user can visit `/contact`, submit the structured inquiry with the required fields, and receive clear confirmation without relying on an external integration

### Implementation for User Story 3

- [x] T026 [P] [US3] Model Contact page content and inquiry guidance in `packages/lib/src/content/site-content.ts`
- [x] T027 [P] [US3] Define lead submission validation and inquiry types in `packages/types/src/index.ts` and `apps/web/src/components/contact/inquirySchema.ts`
- [x] T028 [P] [US3] Implement the inquiry form UI and field-level validation in `apps/web/src/components/contact/ContactForm.tsx`
- [x] T029 [P] [US3] Implement the contact panel composition and confirmation state in `apps/web/src/components/contact/ContactPanel.tsx`
- [x] T030 [US3] Implement the Contact route and metadata in `apps/web/src/app/contact/page.tsx`
- [x] T031 [US3] Ensure CTA targets across structured content resolve to the inquiry-first contact flow in `packages/lib/src/content/site-content.ts` and `packages/lib/src/theme/navigation.ts`

**Checkpoint**: All three user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and verification that affect multiple user stories

- [x] T032 [P] Add responsive and reduced-motion refinements in `apps/web/src/app/globals.css`, `packages/ui/src/components/compositions/PageHero.tsx`, and related section components under `apps/web/src/components/page-sections/`
- [x] T033 [P] Tighten SEO and structured metadata coverage in `packages/lib/src/seo/metadata.ts` and route files under `apps/web/src/app/`
- [x] T034 [P] Align route contract, content model, and portfolio detail coverage in `packages/lib/src/content/site-content.ts`, `packages/lib/src/content/portfolio-content.ts`, and `apps/web/src/app/portfolio/[slug]/page.tsx`
- [x] T035 Run workspace verification and route smoke checks using the commands in `specs/001-premium-agency-foundation/quickstart.md`
- [x] T036 Update onboarding notes and implementation progress context in `README.md` and `AGENTS.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - blocks all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational completion - forms the MVP
- **User Story 2 (Phase 4)**: Depends on Foundational completion and can proceed after or alongside US1 once shared shell decisions are stable
- **User Story 3 (Phase 5)**: Depends on Foundational completion and can proceed after or alongside US2
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: No dependency on other stories after Foundation
- **User Story 2 (P2)**: Depends on the shared page renderer and content system from Phase 2, but remains independently testable from Contact
- **User Story 3 (P3)**: Depends on the shared page renderer and CTA/content system from Phase 2, but remains independently testable from Services/Portfolio pages

### Parallel Opportunities

- `T003` and `T004` can run in parallel after `T001`
- `T006`, `T007`, and `T008` can run in parallel after `T005`
- `T012` and `T013` can run in parallel inside US1
- `T017`, `T018`, and `T019` can run in parallel inside US2
- `T026`, `T027`, `T028`, and `T029` can run in parallel inside US3 with shared coordination on types
- `T032`, `T033`, and `T034` can run in parallel during polish

---

## Parallel Example: User Story 2

```bash
# Launch structured content and section work together:
Task: "Model Services, Portfolio, Process, and About page content in packages/lib/src/content/site-content.ts"
Task: "Add portfolio entry data and project detail content helpers in packages/lib/src/content/portfolio-content.ts"
Task: "Create supporting page section components in apps/web/src/components/page-sections/ServicePillars.tsx, apps/web/src/components/page-sections/PortfolioGrid.tsx, apps/web/src/components/page-sections/ProcessMethodology.tsx, and apps/web/src/components/page-sections/AboutNarrative.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate the Home page independently at `/`

### Incremental Delivery

1. Complete Setup + Foundational to establish the monorepo, content model, and shared UI system
2. Deliver User Story 1 as the first credible marketing increment
3. Deliver User Story 2 to add evaluation depth and proof
4. Deliver User Story 3 to complete the qualified inquiry funnel
5. Finish with cross-cutting refinement and verification

### Parallel Team Strategy

1. One developer handles root workspace and package setup
2. One developer handles shared content/types/lib contracts
3. One developer handles shared UI primitives and compositions
4. After Foundation, separate developers can own US1, US2, and US3 in parallel with coordination on shared files

---

## Notes

- [P] tasks target disjoint files or file groups and are suitable for parallel execution
- User story labels map directly to the three clarified user journeys in `spec.md`
- The suggested MVP scope is **User Story 1 only**
- Format validation: all tasks use checkbox, task ID, optional parallel marker, optional story label, and explicit file paths
