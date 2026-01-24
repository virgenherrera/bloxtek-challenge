# Schemas

Shared Zod schemas for contracts between API, Web, and E2E.

Back to root: [README.md](../../README.md)
Back to packages: [packages/README.md](../README.md)

## What it contains

- `HealthQuerySchema`: parses and normalizes health query params.
- `HealthResponseSchema`: validates the health response using `.strict()`.

## Why it helps

- Single contract shared by all apps.
- API builds DTOs from the schema.
- Web validates responses before rendering.
- E2E asserts payload shape consistently.

## Build

```bash
pnpm -C packages/schemas run build
```

## Tests

```bash
pnpm -C packages/schemas run test:ci
```
