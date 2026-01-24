import { cookies } from 'next/headers';

import {
  AuthMeResponseSchema,
  type AuthMeResponse,
  type AuthUser,
} from '@packages/schemas';
import { z } from 'zod';
import { AUTH_COOKIE_NAME } from '../lib/auth.constants';
import { getServerConfig } from '../lib/app-config';

export const getServerAuthUser = async (): Promise<AuthUser | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const { apiBaseUrl } = getServerConfig();
  const response = await fetch(new URL('/api/auth/me', apiBaseUrl).href, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return null;
  }

  const json = await response.json();
  const parsed = (AuthMeResponseSchema as z.ZodType<AuthMeResponse>).parse(
    json,
  );

  return parsed.user;
};
