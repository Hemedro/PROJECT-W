# PROJECT-W Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-03-18

## Active Technologies

- TypeScript 5.x on Node.js 22.x
- Next.js App Router
- React 19
- Tailwind CSS
- Framer Motion
- React Hook Form
- Zod
- pnpm workspaces
- Turborepo

## Project Structure

```text
apps/
  web/
packages/
  config/
  lib/
  types/
  ui/
specs/
```

## Commands

- `pnpm install`
- `pnpm dev`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm build`

## Code Style

- Keep structured content in `packages/lib`
- Keep canonical domain types in `packages/types`
- Keep reusable presentation in `packages/ui`
- Keep route composition in `apps/web`

## Recent Changes

- 001-premium-agency-foundation: Added premium agency marketing-site monorepo foundation with inquiry-first funnel, portfolio detail routes, and shared UI/content packages

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
