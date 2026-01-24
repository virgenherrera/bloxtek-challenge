import { afterEach, describe, expect, it, vi } from 'vitest';

import { HealthService } from './health.service';

const createMockResponse = (body: unknown, ok = true, status = 200) => ({
  ok,
  status,
  json: vi.fn().mockResolvedValue(body),
});

describe('HealthService', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('fetches and parses health payload', async () => {
    // Arrange
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        status: 'OK',
        appMeta: 'api@1.0.0',
        uptime: '1s',
      }),
    );
    const apiUrl = 'http://localhost:3001';
    const service = new HealthService(apiUrl, { fetchFn: mockFetch });
    const expectedUrl = service.buildHealthUrl().href;

    // Act
    const result = await service.fetchHealth();

    // Assert
    expect(mockFetch).toHaveBeenCalledWith(expectedUrl, { cache: 'no-store' });
    expect(result.status).toBe('OK');
  });

  it('throws on non-ok responses', async () => {
    // Arrange
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({ status: 'OK' }, false, 500));
    const service = new HealthService('http://localhost:3001', {
      fetchFn: mockFetch,
    });

    // Act
    const resultPromise = service.fetchHealth();

    // Assert
    await expect(resultPromise).rejects.toThrow('Health request failed: 500');
  });

  it('throws when api base url is missing', () => {
    expect(() => new HealthService('', {})).toThrow(
      'NEXT_PUBLIC_API_BASE_URL is required',
    );
  });

  it('throws when schema validation fails', async () => {
    // Arrange
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({ status: 'NOPE' }));
    const service = new HealthService('http://localhost:3001', {
      fetchFn: mockFetch,
    });

    // Act
    const resultPromise = service.fetchHealth();

    // Assert
    await expect(resultPromise).rejects.toThrow();
  });
});
