# Packages

Shared libraries live here. The goal is to avoid duplication and keep API, Web, and E2E aligned on the same contracts.

## Contents

- Constants: [packages/constants/README.md](packages/constants/README.md)
  - Reusable constants (e.g. truthy parsing expressions).
- Schemas: [packages/schemas/README.md](packages/schemas/README.md)
  - Shared strict Zod schemas for requests/responses.
- Env paths live in `packages/constants` so all apps reference the same root `.env`.

## Why it matters

- Less drift between apps.
- One place to update validation rules.
- Tests in each app verify the contract stays stable.

Back to root: [README.md](../README.md)
