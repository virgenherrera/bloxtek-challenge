# Apps

This folder contains the applications in the monorepo. Each app is independent but shares quality rules, TypeScript config, and Zod contracts with the rest of the system.

## Contents

- API (NestJS): [apps/api/README.md](apps/api/README.md)
  - REST backend with Health endpoint and OpenAPI artifact.
  - Unit + integration tests with Jest.
- Web (Next.js): [apps/web/README.md](apps/web/README.md)
  - UI that consumes the API and validates with Zod.
  - Unit tests with Vitest.
- E2E (Playwright): [apps/e2e/README.md](apps/e2e/README.md)
  - Smoke and regression tests with tags.
  - Strict POM with classes for page and API helpers.

## Suggested flow

1. `pnpm dev` to start API and Web.
2. `pnpm run test:ci` for the full quality pipeline.
3. `pnpm run test:e2e:web` to validate the real integration.

Back to root: [README.md](../README.md)
