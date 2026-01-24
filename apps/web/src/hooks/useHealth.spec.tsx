import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useHealth } from './useHealth';

describe('useHealth', () => {
  it('returns loading then data', async () => {
    // Arrange
    const fetchHealth = vi.fn().mockResolvedValue({ status: 'OK' });
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    // Act
    const { result } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        serviceFactory,
      }),
    );

    // Assert
    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({ status: 'OK' });
    expect(result.current.error).toBeNull();
  });

  it('returns error when service rejects', async () => {
    // Arrange
    const fetchHealth = vi.fn().mockRejectedValue(new Error('Boom'));
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    // Act
    const { result } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        serviceFactory,
      }),
    );

    // Assert
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error?.message).toBe('Boom');
  });

  it('uses provided service instance', async () => {
    const fetchHealth = vi.fn().mockResolvedValue({ status: 'OK' });
    const service = { fetchHealth } as never;

    const { result } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        service,
      }),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(fetchHealth).toHaveBeenCalled();
  });

  it('handles non-error failures', async () => {
    const fetchHealth = vi.fn().mockRejectedValue('Oops');
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    const { result } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        serviceFactory,
      }),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error?.message).toBe('Unknown error');
  });

  it('uses env api base url when none provided', async () => {
    process.env.NEXT_PUBLIC_API_BASE_URL = 'http://localhost:3001';
    const fetchHealth = vi.fn().mockResolvedValue({ status: 'OK' });
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    const { result } = renderHook(() =>
      useHealth({
        serviceFactory,
      }),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(serviceFactory).toHaveBeenCalledWith('http://localhost:3001');
  });

  it('does not update state after unmount', async () => {
    const fetchHealth = vi.fn();
    let resolveFetch: ((value: { status: string }) => void) | null = null;
    const pending = new Promise<{ status: string }>((resolve) => {
      resolveFetch = resolve;
    });
    fetchHealth.mockReturnValue(pending);
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    const { unmount } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        serviceFactory,
      }),
    );

    unmount();

    resolveFetch?.({ status: 'OK' });
    await pending;

    expect(fetchHealth).toHaveBeenCalled();
  });

  it('handles errors after unmount', async () => {
    const fetchHealth = vi.fn();
    let rejectFetch: ((reason?: unknown) => void) | null = null;
    const pending = new Promise<unknown>((_, reject) => {
      rejectFetch = reject;
    });
    fetchHealth.mockReturnValue(pending);
    const serviceFactory = vi.fn().mockReturnValue({ fetchHealth });

    const { unmount } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
        serviceFactory,
      }),
    );

    unmount();
    rejectFetch?.(new Error('Boom'));

    await pending.catch(() => undefined);

    expect(fetchHealth).toHaveBeenCalled();
  });

  it('creates default service when none provided', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: vi.fn().mockResolvedValue({ status: 'OK' }),
    });
    vi.stubGlobal('fetch', mockFetch);

    const { result } = renderHook(() =>
      useHealth({
        apiBaseUrl: 'http://localhost:3001',
      }),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(mockFetch).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
