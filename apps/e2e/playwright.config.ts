import dotenv from 'dotenv';
import dotenvExpand from 'dotenv-expand';
import { existsSync } from 'node:fs';

import { defineConfig } from '@playwright/test';

import { ROOT_ENV_PATH } from '@packages/constants';

if (existsSync(ROOT_ENV_PATH)) {
  const envResult = dotenv.config({ path: ROOT_ENV_PATH });
  dotenvExpand.expand(envResult);
}

const webUrl = process.env.WEB_BASE_URL;
const useDocker = process.env.E2E_TARGET === 'docker';
const apiPort = Number(process.env.API_PORT);
const webPort = Number(process.env.WEB_PORT);

if (!webUrl) {
  throw new Error('WEB_BASE_URL is required');
}

if (!useDocker) {
  if (!Number.isInteger(apiPort) || apiPort <= 0) {
    throw new Error('API_PORT is required');
  }

  if (!Number.isInteger(webPort) || webPort <= 0) {
    throw new Error('WEB_PORT is required');
  }
}

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  webServer: useDocker
    ? undefined
    : [
        {
          command: 'exec pnpm start:prod',
          cwd: '../api',
          port: apiPort,
          reuseExistingServer: false,
          gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 },
        },
        {
          command: 'exec pnpm start:prod',
          cwd: '../web',
          port: webPort,
          reuseExistingServer: false,
          gracefulShutdown: { signal: 'SIGTERM', timeout: 5_000 },
        },
      ],
  outputDir: '../../coverage/e2e/test-results',
  use: {
    baseURL: webUrl,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chrome',
      use: { browserName: 'chromium', channel: 'chrome' },
    },
    {
      name: 'edge',
      use: { browserName: 'chromium', channel: 'msedge' },
    },
    {
      name: 'firefox',
      use: { browserName: 'firefox' },
    },
  ],
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: '../../coverage/e2e/report' }],
    ['junit', { outputFile: '../../coverage/e2e/junit.xml' }],
  ],
});
