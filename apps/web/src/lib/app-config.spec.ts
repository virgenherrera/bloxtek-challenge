import { describe, expect, it, vi } from 'vitest';

const loadConfigModule = async () => {
  vi.resetModules();

  return import('./app-config');
};

describe('app-config', () => {
  it('loads public and server config from env', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'http://localhost:3001';
    process.env.API_BASE_URL = 'http://localhost:3001';

    const { getPublicConfig, getServerConfig } = await loadConfigModule();

    expect(getPublicConfig().apiBaseUrl).toBe('http://localhost:3001');
    expect(getServerConfig().apiBaseUrl).toBe('http://localhost:3001');
  });

  it('returns cached config on subsequent calls', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'http://localhost:3002';
    process.env.API_BASE_URL = 'http://localhost:3002';

    const { getPublicConfig, getServerConfig } = await loadConfigModule();

    expect(getPublicConfig().apiBaseUrl).toBe('http://localhost:3002');
    expect(getPublicConfig().apiBaseUrl).toBe('http://localhost:3002');
    expect(getServerConfig().apiBaseUrl).toBe('http://localhost:3002');
    expect(getServerConfig().apiBaseUrl).toBe('http://localhost:3002');
  });

  it('throws for missing public config', async () => {
    delete process.env.NEXT_PUBLIC_API_BASE_URL;
    process.env.API_BASE_URL = 'http://localhost:3001';

    const { getPublicConfig } = await loadConfigModule();

    expect(() => getPublicConfig()).toThrow(
      'Invalid public environment configuration',
    );
  });

  it('throws for missing server config', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'http://localhost:3001';
    delete process.env.API_BASE_URL;

    const { getServerConfig } = await loadConfigModule();

    expect(() => getServerConfig()).toThrow(
      'Invalid server environment configuration',
    );
  });
});
