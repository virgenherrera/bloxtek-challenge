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
});
