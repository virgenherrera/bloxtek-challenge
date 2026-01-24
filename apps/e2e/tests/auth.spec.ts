import { expect, test } from '@playwright/test';

import { AuthApi } from './pom/auth.api';
import { AuthPage } from './pom/auth.page';

const apiUrl = process.env.API_BASE_URL;

if (!apiUrl) {
  throw new Error('API_BASE_URL is required');
}

test('login with existing user @smoke @regression', async ({
  page,
  request,
}) => {
  const authApi = new AuthApi(request);
  const authPage = new AuthPage(page);

  const unique = `${Date.now()}-${test.info().project.name}-${Math.random()
    .toString(16)
    .slice(2, 8)}`;
  const user = {
    name: 'Login User',
    email: `login+${unique}@example.com`,
    password: 'Str0ng!Passw0rd',
  };

  await authApi.register(apiUrl, user);
  await authPage.gotoLogin();
  await authPage.login({ email: user.email, password: user.password });
  await authPage.expectDashboard();
});

test('dashboard is protected without token @regression', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
});
