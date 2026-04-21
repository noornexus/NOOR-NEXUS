# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- `artifacts/noor-nexus`: React/Vite web app for the NOOR NEXUS sovereign edge intelligence landing page. Features: Entry Guard splash screen with "INITIATE SYSTEM" button; Sovereign Manifesto modal with Web Speech API TTS; hamburger mobile navigation; EN/TR language switching; hero video with HUD frame (2026-03-27 recording); 4 key videos embedded (hero, telemetry, NOOR-ONE engine, footer background); 10-domain ecosystem cards including NOOR PARS 🤖, NOOR CEZERİ 🦾, NOOR PHONE 📱; live terminal telemetry boot sequence; metrics strip (98.7ns, 0.31W, 16.8µW/MHz, ITAR-FREE); NOOR-ONE engine video; roadmap and contact sections.
- `artifacts/data-app`: Data visualization dashboard for NOOR NEXUS telemetry at `/data-app/`. It uses generated API hooks, Recharts, CSV export, print/PDF export, dark mode, auto-refresh controls, KPI cards, telemetry charts, domain readiness, TRL roadmap, and milestone table views backed by shared API routes.
- `artifacts/api-server`: Shared Express API service. It serves health checks and NOOR telemetry endpoints under `/api/noor/telemetry/*` for the dashboard.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Charts/data UI**: Recharts, TanStack React Query, TanStack React Table, react-csv, PapaParse

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/data-app run dev` — run NOOR NEXUS telemetry dashboard locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
