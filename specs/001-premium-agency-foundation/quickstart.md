# Quickstart: Premium Agency Website Foundation

## Goal

Stand up the monorepo foundation, render the six core marketing routes, and validate the inquiry-first content architecture before deeper polish or integrations are added.

## Workspace Shape

```text
apps/
  web/
packages/
  ui/
  config/
  lib/
  types/
```

## Initial Setup

1. Install dependencies with `pnpm install`.
2. Verify the active branch is `001-premium-agency-foundation`.
3. Create the root workspace files:
   - `package.json`
   - `pnpm-workspace.yaml`
   - `turbo.json`
   - `tsconfig.base.json`
4. Add the shared packages:
   - `packages/ui`
   - `packages/config`
   - `packages/lib`
   - `packages/types`
5. Create the Next.js app at `apps/web`.

## Build Order

1. Define canonical domain types in `packages/types`.
2. Define content, theme, and SEO helpers in `packages/lib`.
3. Build reusable primitives and compositions in `packages/ui`.
4. Implement route structure and page renderers in `apps/web`.
5. Add structured content for Home, Services, Portfolio, Process, About, and Contact.
6. Implement the Contact inquiry UI with moderate qualification.
7. Add portfolio detail routes and placeholder proof content.
8. Verify metadata, responsive behavior, and reduced-motion support.

## Validation Pass

Run these checks once the scaffold is in place:

1. `pnpm typecheck`
2. `pnpm lint`
3. `pnpm build`
4. Route smoke test for:
   - `/`
   - `/services`
   - `/portfolio`
   - `/portfolio/[slug]`
   - `/process`
   - `/about`
   - `/contact`
5. Validate that inquiry UI captures all required fields.
6. Confirm portfolio detail pages exist for every launch showcase entry.

## Non-Goals for This Phase

- No live CMS integration yet
- No booking integration yet
- No blog or insights implementation yet
- No backend persistence required for inquiries in the foundation phase unless added by a later task set
