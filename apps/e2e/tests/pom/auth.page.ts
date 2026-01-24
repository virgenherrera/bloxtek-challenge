import { expect, type Page } from '@playwright/test';

export type AuthUserFixture = {
  name: string;
  email: string;
  password: string;
};

export class AuthPage {
  constructor(private readonly page: Page) {}

  async gotoLogin(): Promise<void> {
    await this.page.goto('/login');
  }

  async gotoRegister(): Promise<void> {
    await this.page.goto('/register');
  }

  async register(user: AuthUserFixture): Promise<void> {
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/auth/register') &&
        response.request().method() === 'POST',
    );
    await this.page.getByLabel('Name').fill(user.name);
    await this.page.getByLabel('Email').fill(user.email);
    await this.page.getByLabel('Password').fill(user.password);
    await this.page.getByRole('button', { name: 'Register' }).click();
    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
  }

  async login(
    user: Pick<AuthUserFixture, 'email' | 'password'>,
  ): Promise<void> {
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/auth/login') &&
        response.request().method() === 'POST',
    );
    await this.page.getByLabel('Email').fill(user.email);
    await this.page.getByLabel('Password').fill(user.password);
    await this.page.getByRole('button', { name: 'Login' }).click();
    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
  }

  async expectDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard/);
    await expect(
      this.page.getByRole('heading', { name: 'Dashboard' }),
    ).toBeVisible();
  }
}
