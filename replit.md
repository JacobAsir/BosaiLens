# BosaiLens Workspace

## Overview

pnpm workspace monorepo using TypeScript. BosaiLens is a Japan-first disaster-readiness and alert interpretation assistant.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: OpenAI via Replit AI Integrations proxy (gpt-5-mini for explanations only)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Architecture

### Safety Boundary
BosaiLens separates three distinct layers in every response:
1. **Official source signal/data** — raw alert content attributed to JMA/NHK/government
2. **Interpreted explanation** — deterministic rule output + LLM phrasing
3. **Preparedness suggestions** — hazard-specific checklist templates

### Backend (artifacts/api-server)
Layered architecture:
- `src/alerts/fixtures.ts` — Mock alert data for demo mode
- `src/rules/hazardMap.ts` — **Deterministic** hazard type detection via keyword rules (no LLM)
- `src/rules/severityMap.ts` — **Deterministic** severity/urgency mapping via keyword rules (no LLM)
- `src/services/normalization.ts` — Alert normalization (standardizes input)
- `src/services/explanation.ts` — LLM layer (OpenAI, phrasing ONLY, cannot change severity/hazard)
- `src/data/preparedness.ts` — Bilingual checklist templates by hazard type
- `src/routes/` — Express route handlers

### API Endpoints
- `GET /api/regions` — Supported Japanese regions
- `GET /api/alerts?region=&hazard_type=` — Alerts (mock mode)
- `GET /api/demo-alerts` — Demo mode alerts
- `GET /api/hazard-summary?region=` — Grouped severity counts
- `POST /api/interpret-alert` — Full interpretation pipeline: normalize → rules → LLM explain
- `GET /api/preparedness-checklists?hazard_type=` — Preparation checklists
- `GET /api/healthz` — Health check

### Frontend (artifacts/bosailens)
React + Vite app at `/`:
- `/` — Home with live hazard summary
- `/alerts` — Alert list with region filter + demo mode toggle
- `/alerts/:id` — Alert detail: official content vs. interpreted guidance (visually separated)
- `/preparedness` — Interactive bilingual checklists by hazard type
- `/about` — Data sources and disclaimer

### Important Design Constraint
**LLM is NEVER used for severity or urgency decisions.** 
The `detectHazardType()` and `mapSeverity()` functions in `src/rules/` are purely deterministic keyword-matching rules. The LLM (in `explanation.ts`) is only called after rules have already determined the hazard type and severity, and its system prompt explicitly forbids it from changing those values.

## Environment Variables

- `AI_INTEGRATIONS_OPENAI_BASE_URL` — Replit AI Integrations proxy URL
- `AI_INTEGRATIONS_OPENAI_API_KEY` — Replit AI Integrations API key
- `SESSION_SECRET` — Session secret

## Hazard Types Supported
`heavy_rain | typhoon | flood | earthquake | heat | evacuation | unknown`

## Severity Levels
`advisory (L2) | watch (L3) | warning (L4) | emergency (L5) | unknown`

## Processing Modes
`mock | live | fallback` — MVP runs in mock mode; live feed integration is future-ready via the abstraction layer.
