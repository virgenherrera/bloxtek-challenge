import { test } from '@playwright/test';

import { HealthApi } from './pom/health.api';
import { HealthPage } from './pom/health.page';

const apiUrl = process.env.API_BASE_URL;

if (!apiUrl) {
  throw new Error('API_BASE_URL is required');
}

test('web shows health from api @smoke @regression', async ({
  page,
  request,
}) => {
  const healthApi = new HealthApi(request);
  const healthPage = new HealthPage(page);

  await healthApi.assertHealthy(apiUrl);
  await healthPage.goto();
  await healthPage.expectHealthy();
});
