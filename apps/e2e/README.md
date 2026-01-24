# E2E (Playwright)

End-to-end tests that validate the real integration between API and Web. Uses strict POM and @smoke/@regression tags for clean segmentation.

Back to root: [README.md](../../README.md)
Back to apps: [apps/README.md](../README.md)

## What it validates

- API responds correctly to the health endpoint.
- Web consumes the API and renders the expected state.
- Contract consistency through shared Zod schemas.
- Root `.env` support via `ROOT_ENV_PATH` from `@packages/constants`.
- Uses `API_BASE_URL` and `WEB_BASE_URL` from the root `.env`.

## Setup

```bash
pnpm install
pnpm -C apps/e2e exec playwright install
```

## Playwright config highlights

- `webServer` starts API and Web with `exec pnpm start:prod`, using `gracefulShutdown` to send `SIGTERM` and wait for clean shutdown.
- Projects: chrome, edge, firefox.
- Reports:
  - HTML: `coverage/e2e/report/`
  - JUnit: `coverage/e2e/junit.xml`
  - Artifacts: `coverage/e2e/test-results/`

## Tests

Static checks (security + eslint + prettier):

```bash
pnpm -C apps/e2e run test:static
```

Full suite:

```bash
pnpm -C apps/e2e run test:ci
```

Smoke / regression:

```bash
pnpm -C apps/e2e run test:smoke
pnpm -C apps/e2e run test:regression
```

Headed (watch browsers):

```bash
pnpm -C apps/e2e run test:headed:chrome
pnpm -C apps/e2e run test:headed:edge
pnpm -C apps/e2e run test:headed:firefox
```

## Strict POM

Classes live in `apps/e2e/tests/pom/` and encapsulate selectors + actions. This improves reusability, readability, and maintenance.
