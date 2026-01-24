import { useMemo, useState } from 'react';
import {
  AuthLoginRequestSchema,
  AuthRegisterRequestSchema,
} from '@packages/schemas';
import { z } from 'zod';

import { useAppContext } from '../contexts/app-context';
import { AuthService } from '../services/auth.service';

export type AuthMode = 'login' | 'register';

type AuthFormErrors = Record<string, string>;

export const useAuthForm = (mode: AuthMode) => {
  const authService = useMemo(() => new AuthService(), []);
  const { setCurrentUser } = useAppContext();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<AuthFormErrors>({});

  const submit = async (values: {
    email: string;
    password: string;
    name?: string;
  }) => {
    setPending(true);
    setError(null);
    setFieldErrors({});

    const schema =
      mode === 'login' ? AuthLoginRequestSchema : AuthRegisterRequestSchema;
    const payload =
      mode === 'login'
        ? { email: values.email, password: values.password }
        : { email: values.email, password: values.password, name: values.name };
    const result = (schema as z.ZodTypeAny).safeParse(payload);

    if (!result.success) {
      const flattened = result.error.flatten().fieldErrors as Record<
        string,
        string[]
      >;
      const nextErrors: AuthFormErrors = {};

      Object.entries(flattened).forEach(([field, errors]) => {
        if (errors?.length) {
          nextErrors[field] = errors[0] ?? 'Invalid value';
        }
      });

      setFieldErrors(nextErrors);
      setPending(false);

      return { ok: false };
    }

    try {
      if (mode === 'login') {
        const response = await authService.login(result.data);
        setCurrentUser({ status: 'authenticated', user: response.user });
      } else {
        const response = await authService.register(result.data);
        setCurrentUser({ status: 'authenticated', user: response.user });
      }

      setPending(false);

      return { ok: true };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
      setPending(false);

      return { ok: false };
    }
  };

  return {
    pending,
    error,
    fieldErrors,
    submit,
  };
};
