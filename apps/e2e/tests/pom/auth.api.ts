import { expect, type APIRequestContext } from '@playwright/test';

import type { AuthUserFixture } from './auth.page';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async register(apiBaseUrl: string, user: AuthUserFixture): Promise<void> {
    const response = await this.request.post(
      `${apiBaseUrl}/api/auth/register`,
      {
        data: user,
      },
    );

    expect(response.ok()).toBeTruthy();
  }
}
