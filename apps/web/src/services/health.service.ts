import { HealthResponseSchema } from '../lib/health.schema';

export type HealthServiceDeps = {
  fetchFn?: typeof fetch;
};

export class HealthService {
  private readonly fetchFn: typeof fetch;

  constructor(
    private readonly apiBaseUrl: string,
    deps: HealthServiceDeps = {},
  ) {
    if (!apiBaseUrl) {
      throw new Error('NEXT_PUBLIC_API_BASE_URL is required');
    }

    const baseFetch = deps.fetchFn ?? fetch;
    this.fetchFn = baseFetch.bind(globalThis);
  }

  buildHealthUrl(): URL {
    const url = new URL('/api/health', this.apiBaseUrl);
    url.searchParams.set('appMeta', 'true');
    url.searchParams.set('uptime', 'true');

    return url;
  }

  async fetchHealth() {
    const response = await this.fetchFn(this.buildHealthUrl().href, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Health request failed: ${response.status}`);
    }

    const json = await response.json();

    return HealthResponseSchema.parse(json);
  }
}

export const getApiBaseUrlFromEnv = () => {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error('NEXT_PUBLIC_API_BASE_URL is required');
  }

  return apiBaseUrl;
};
