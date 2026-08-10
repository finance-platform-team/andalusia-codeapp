# Andalusia Code App

A production Power Apps Code App (React + TypeScript + Dataverse) built on a
feature-based architecture with a strict dependency boundary between the UI and
generated Power Platform code.

## Stack
- React 18 + TypeScript (strict)
- Power Apps Code Apps SDK (`@microsoft/power-apps`)
- Vite
- React Router
- Dataverse (via generated models/services)

## Getting started
```bash
npm install
npm run dev
```

## Scripts
- `npm run dev` — start dev server
- `npm run build` — typecheck + production build
- `npm run typecheck` — TypeScript only
- `npm run lint` — ESLint

## Project layout
```
src/
├── app/          bootstrap, routing, providers, layouts
├── features/     business domains (offers, collection, cash-flow, claims)
├── core/         cross-cutting infra (auth, permissions, power-platform, logging, errors)
├── shared/       generic reusable UI + utilities
└── generated/    auto-generated Power Platform code (READ-ONLY)
```

## Read before contributing
- `ARCHITECTURE.md` — why the architecture is shaped this way
- `AGENTS.md` — the engineering contract (also governs any AI assistant)
- `CONTRIBUTING.md` — how to add features / datasources / components

## Generated code
`src/generated/` is treated as an external dependency and is **read-only**.
Regenerate it via the Power Apps CLI; never edit it by hand.

> The current `src/generated/` contents are **mock/stubbed** so the app runs
> out-of-the-box. Replace them with real PAC-generated output when connecting
> to Dataverse.
