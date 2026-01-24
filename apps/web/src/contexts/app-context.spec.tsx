import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AppProvider, useAppContext } from './app-context';

describe('app-context', () => {
  it('throws when used without provider', () => {
    expect(() => renderHook(() => useAppContext())).toThrow(
      'AppContext is not available.',
    );
  });

  it('provides authenticated user state', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppProvider
        initialUser={{
          status: 'authenticated',
          user: {
            id: '1',
            email: 'user@test.com',
            name: 'User',
            createdAt: new Date().toISOString(),
          },
        }}
      >
        {children}
      </AppProvider>
    );

    const { result } = renderHook(() => useAppContext(), { wrapper });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.currentUser.status).toBe('authenticated');
  });

  it('defaults to anonymous user', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AppProvider>{children}</AppProvider>
    );

    const { result } = renderHook(() => useAppContext(), { wrapper });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.currentUser.status).toBe('anonymous');
  });
});
