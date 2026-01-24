# Web (Next.js)

Next.js UI that consumes the API, validates data with Zod, and follows a clean flow for growth.

Back to root: [README.md](../../README.md)
Back to apps: [apps/README.md](../README.md)

## What this gives you

- Strict TypeScript Next.js app.
- Clear data flow: service -> hook -> components.
- Shared Zod validation via `@packages/schemas`.
- Dedicated loader to demonstrate loading states.
- Root `.env` support via `ROOT_ENV_PATH` from `@packages/constants`.
- Uses `NEXT_PUBLIC_API_BASE_URL` to reach the API (no fallback).

## Code structure (quick map)

- `src/services/`: HTTP calls + Zod validation.
- `src/hooks/`: encapsulates loading/data/error.
- `src/components/`: UI building blocks.
- `src/app/`: Next.js App Router entry points.

## Setup

```bash
pnpm install
```

## Dev

```bash
pnpm -C apps/web dev
```

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm -C apps/web run test:static
```

Unit tests (Vitest + coverage):

```bash
pnpm -C apps/web run test:ci
```

Coverage:

- `coverage/web/unit/`

## Build

```bash
pnpm -C apps/web build
```

Artifacts:

- Output at `apps/web/.next/`.
