FROM node:24.12.0-bookworm AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

RUN corepack enable && corepack prepare pnpm@10.28.1 --activate

WORKDIR /repo

FROM base AS deps

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY apps/e2e/package.json apps/e2e/package.json
COPY packages/constants/package.json packages/constants/package.json
COPY packages/schemas/package.json packages/schemas/package.json

RUN pnpm install --frozen-lockfile

FROM deps AS ci

ARG NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL

COPY . .

RUN pnpm -w run build:packages
RUN pnpm -C apps/web run build

CMD ["pnpm", "-C", "apps/web", "run", "test:ci"]

FROM base AS prod

ENV NODE_ENV=production

WORKDIR /repo

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/web/package.json apps/web/package.json
COPY packages/constants/package.json packages/constants/package.json
COPY packages/schemas/package.json packages/schemas/package.json

RUN PNPM_ENABLE_PREPARE=false HUSKY=0 pnpm install --frozen-lockfile --prod

COPY --from=ci /repo/packages/constants/dist /repo/packages/constants/dist
COPY --from=ci /repo/packages/schemas/dist /repo/packages/schemas/dist
COPY --from=ci /repo/apps/web/.next /repo/apps/web/.next
COPY --from=ci /repo/apps/web/public /repo/apps/web/public
COPY --from=ci /repo/apps/web/next.config.mjs /repo/apps/web/next.config.mjs

EXPOSE 3002

WORKDIR /repo/apps/web

CMD ["pnpm", "start:prod"]
