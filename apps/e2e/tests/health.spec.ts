import { test } from '@playwright/test';

import { AuthPage } from './pom/auth.page';
import { HealthApi } from './pom/health.api';
import { HealthPage } from './pom/health.page';

const apiUrl = process.env.API_BASE_URL;

if (!apiUrl) {
  throw new Error('API_BASE_URL is required');
}

test('web shows health from api after register @smoke @regression', async ({
  page,
  request,
}) => {
  const healthApi = new HealthApi(request);
  const healthPage = new HealthPage(page);
  const authPage = new AuthPage(page);

  const user = {
    name: 'Health User',
    email: `health+${Date.now()}@example.com`,
    password: 'Str0ng!Passw0rd',
  };

  await healthApi.assertHealthy(apiUrl);
  await authPage.gotoRegister();
  await authPage.register(user);
  await authPage.expectDashboard();
  await healthPage.expectHealthy();
});
