# Constants

Shared constants used across apps to prevent duplication and keep behavior consistent.

Back to root: [README.md](../../README.md)
Back to packages: [packages/README.md](../README.md)

## What it contains

- `TruthyExpression`: centralized regex for parsing truthy values in queries or configs.
- `ROOT_DIR` and `ROOT_ENV_PATH`: shared paths to the repo root and root `.env`.

## Why it helps

- One source of truth for truthy parsing.
- Shared env paths so each app can decide how to load `.env`.

## Build

```bash
pnpm -C packages/constants run build
```

## Tests

```bash
pnpm -C packages/constants run test:ci
```
