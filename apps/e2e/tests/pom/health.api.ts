import { expect, type APIRequestContext } from '@playwright/test';
import { HealthResponseSchema } from '@packages/schemas';

export class HealthApi {
  constructor(private readonly request: APIRequestContext) {}

  async assertHealthy(apiUrl: string): Promise<void> {
    const response = await this.request.get(
      `${apiUrl}/api/health?appMeta=true&uptime=true`,
    );

    expect(response.ok()).toBeTruthy();

    const json = await response.json();
    const parsed = HealthResponseSchema.parse(json);
    expect(parsed.status).toBe('OK');
  }
}
