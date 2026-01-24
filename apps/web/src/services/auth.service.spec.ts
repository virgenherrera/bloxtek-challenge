import { afterEach, describe, expect, it, vi } from 'vitest';

import { AuthService } from './auth.service';

const createMockResponse = (body: unknown, ok = true, status = 200) => ({
  ok,
  status,
  json: vi.fn().mockResolvedValue(body),
});

describe('AuthService', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('registers a user via api route', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        accessToken: 'token',
        user: {
          id: '1',
          email: 'user@test.com',
          name: 'User',
          createdAt: new Date().toISOString(),
        },
      }),
    );
    const service = new AuthService('http://localhost:3002', {
      fetchFn: mockFetch,
    });

    const result = await service.register({
      email: 'user@test.com',
      name: 'User',
      password: 'P@ssw0rd!',
    });

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:3002/api/auth/register',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(result.accessToken).toBe('token');
  });

  it('logs in a user via api route', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        accessToken: 'token',
        user: {
          id: '1',
          email: 'user@test.com',
          name: 'User',
          createdAt: new Date().toISOString(),
        },
      }),
    );
    const service = new AuthService('', { fetchFn: mockFetch });

    const result = (await service.login({
      email: 'user@test.com',
      password: 'P@ssw0rd!',
    })) as { user: { email: string } };

    expect(mockFetch).toHaveBeenCalledWith(
      '/api/auth/login',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(result.user.email).toBe('user@test.com');
  });

  it('throws on failed responses with message', async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValue(
        createMockResponse({ message: 'Invalid' }, false, 401),
      );
    const service = new AuthService('', { fetchFn: mockFetch });

    await expect(
      service.login({ email: 'user@test.com', password: 'P@ssw0rd!' }),
    ).rejects.toThrow('Invalid');
  });

  it('fetches profile via me', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        user: {
          id: '1',
          email: 'user@test.com',
          name: 'User',
          createdAt: new Date().toISOString(),
        },
      }),
    );
    const service = new AuthService('', { fetchFn: mockFetch });

    const result = await service.me();

    expect(mockFetch).toHaveBeenCalledWith('/api/auth/me', {
      cache: 'no-store',
    });
    expect(result.user.email).toBe('user@test.com');
  });

  it('logs out via api route', async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({ ok: true }, true, 200));
    const service = new AuthService('', { fetchFn: mockFetch });

    await service.logout();

    expect(mockFetch).toHaveBeenCalledWith(
      '/api/auth/logout',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('throws generic error when no message is provided', async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValue(createMockResponse({}, false, 500));
    const service = new AuthService('', { fetchFn: mockFetch });

    await expect(
      service.login({ email: 'user@test.com', password: 'P@ssw0rd!' }),
    ).rejects.toThrow('Request failed with status 500');
  });

  it('uses global fetch when no fetch dependency is provided', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      createMockResponse({
        accessToken: 'token',
        user: {
          id: '1',
          email: 'user@test.com',
          name: 'User',
          createdAt: new Date().toISOString(),
        },
      }),
    );
    vi.stubGlobal('fetch', mockFetch);

    const service = new AuthService();
    await service.login({ email: 'user@test.com', password: 'P@ssw0rd!' });

    expect(mockFetch).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('skips json parsing for 204 responses', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 204,
      json: vi.fn(),
    });
    const service = new AuthService('', { fetchFn: mockFetch });

    await expect(
      service.login({ email: 'user@test.com', password: 'P@ssw0rd!' }),
    ).rejects.toThrow('Request failed with status 204');

    expect(mockFetch).toHaveBeenCalled();
  });
});
