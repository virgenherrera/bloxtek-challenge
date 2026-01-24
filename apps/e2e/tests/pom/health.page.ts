import { expect, type Page } from '@playwright/test';

export class HealthPage {
  constructor(private readonly page: Page) {}

  get status() {
    return this.page.getByTestId('health-status');
  }

  get uptime() {
    return this.page.getByTestId('health-uptime');
  }

  get meta() {
    return this.page.getByTestId('health-meta');
  }

  async goto(): Promise<void> {
    await this.page.goto('/dashboard');
  }

  async expectHealthy(): Promise<void> {
    await expect(this.status).toHaveText('OK');
    await expect(this.uptime).not.toHaveText('n/a');
    await expect(this.meta).not.toHaveText('n/a');
  }
}
