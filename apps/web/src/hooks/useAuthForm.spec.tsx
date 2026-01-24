import { renderHook, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AppProvider } from '../contexts/app-context';
import { useAuthForm } from './useAuthForm';

const authMocks = vi.hoisted(() => ({
  mockLogin: vi.fn(),
  mockRegister: vi.fn(),
}));

vi.mock('../services/auth.service', () => {
  class AuthServiceMock {
    login = authMocks.mockLogin;
    register = authMocks.mockRegister;
  }

  return { AuthService: AuthServiceMock };
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AppProvider initialUser={{ status: 'anonymous' }}>{children}</AppProvider>
);

describe('useAuthForm', () => {
  beforeEach(() => {
    authMocks.mockLogin.mockReset();
    authMocks.mockRegister.mockReset();
  });

  it('submits login data successfully', async () => {
    authMocks.mockLogin.mockResolvedValue({
      user: {
        id: '1',
        email: 'user@test.com',
        name: 'User',
        createdAt: new Date().toISOString(),
      },
    });

    const { result } = renderHook(() => useAuthForm('login'), { wrapper });

    await act(async () => {
      await result.current.submit({
        email: 'user@test.com',
        password: 'P@ssw0rd!',
      });
    });

    expect(authMocks.mockLogin).toHaveBeenCalled();
    expect(result.current.error).toBeNull();
  });

  it('submits registration data successfully', async () => {
    authMocks.mockRegister.mockResolvedValue({
      user: {
        id: '2',
        email: 'new@test.com',
        name: 'New User',
        createdAt: new Date().toISOString(),
      },
    });

    const { result } = renderHook(() => useAuthForm('register'), { wrapper });

    await act(async () => {
      await result.current.submit({
        email: 'new@test.com',
        password: 'P@ssw0rd!',
        name: 'New User',
      });
    });

    expect(authMocks.mockRegister).toHaveBeenCalled();
    expect(result.current.error).toBeNull();
  });

  it('shows validation errors for invalid form', async () => {
    const { result } = renderHook(() => useAuthForm('register'), { wrapper });

    await act(async () => {
      await result.current.submit({
        email: 'invalid',
        password: 'weak',
        name: 'A',
      });
    });

    expect(result.current.fieldErrors.email).toBeDefined();
    expect(result.current.fieldErrors.password).toBeDefined();
  });

  it('sets error when service fails', async () => {
    authMocks.mockLogin.mockRejectedValue(new Error('Boom'));

    const { result } = renderHook(() => useAuthForm('login'), { wrapper });

    await act(async () => {
      await result.current.submit({
        email: 'user@test.com',
        password: 'P@ssw0rd!',
      });
    });

    expect(result.current.error).toBe('Boom');
  });

  it('handles non-error failures from service', async () => {
    authMocks.mockLogin.mockRejectedValue('Nope');

    const { result } = renderHook(() => useAuthForm('login'), { wrapper });

    await act(async () => {
      await result.current.submit({
        email: 'user@test.com',
        password: 'P@ssw0rd!',
      });
    });

    expect(result.current.error).toBe('Unexpected error');
  });
});
