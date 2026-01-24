import {
  AuthLoginRequestSchema,
  AuthMeResponseSchema,
  AuthRegisterRequestSchema,
  AuthResponseSchema,
  type AuthLoginRequest,
  type AuthMeResponse,
  type AuthRegisterRequest,
  type AuthResponse,
} from '@packages/schemas';
import { z } from 'zod';

export type AuthServiceDeps = {
  fetchFn?: typeof fetch;
};

export class AuthService {
  private readonly fetchFn: typeof fetch;

  constructor(
    private readonly baseUrl = '',
    deps: AuthServiceDeps = {},
  ) {
    const baseFetch = deps.fetchFn ?? fetch;
    this.fetchFn = baseFetch.bind(globalThis);
  }

  async register(payload: unknown) {
    const parsed = (
      AuthRegisterRequestSchema as z.ZodType<AuthRegisterRequest>
    ).parse(payload);

    return this.post(
      '/api/auth/register',
      parsed,
      AuthResponseSchema as z.ZodType<AuthResponse>,
    );
  }

  async login(payload: unknown) {
    const parsed = (
      AuthLoginRequestSchema as z.ZodType<AuthLoginRequest>
    ).parse(payload);

    return this.post(
      '/api/auth/login',
      parsed,
      AuthResponseSchema as z.ZodType<AuthResponse>,
    );
  }

  async me() {
    return this.get(
      '/api/auth/me',
      AuthMeResponseSchema as z.ZodType<AuthMeResponse>,
    );
  }

  async logout() {
    const LogoutResponseSchema = z.object({ ok: z.boolean() });
    await this.post('/api/auth/logout', {}, LogoutResponseSchema);
  }

  private buildUrl(path: string) {
    if (!this.baseUrl) {
      return path;
    }

    return new URL(path, this.baseUrl).href;
  }

  private async get<T>(path: string, schema: z.ZodType<T>): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path), {
      cache: 'no-store',
    });

    return this.handleResponse(response, schema);
  }

  private async post<T>(
    path: string,
    payload: unknown,
    schema: z.ZodType<T>,
  ): Promise<T> {
    const response = await this.fetchFn(this.buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    return this.handleResponse(response, schema);
  }

  private async handleResponse<T>(
    response: Response,
    schema: z.ZodType<T>,
  ): Promise<T> {
    let json: unknown = null;

    if (response.status !== 204) {
      json = await response.json();
    }

    if (!response.ok) {
      const message =
        typeof (json as { message?: unknown })?.message === 'string'
          ? (json as { message: string }).message
          : `Request failed with status ${response.status}`;

      throw new Error(message);
    }

    return schema.parse(json);
  }
}
