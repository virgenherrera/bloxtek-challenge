import { NextResponse } from 'next/server';

import { AuthMeResponseSchema, type AuthMeResponse } from '@packages/schemas';
import { z } from 'zod';
import { AUTH_COOKIE_NAME } from '../../../../lib/auth.constants';
import { getServerConfig } from '../../../../lib/app-config';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { apiBaseUrl } = getServerConfig();
  const response = await fetch(new URL('/api/auth/me', apiBaseUrl).href, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  });

  const json = await response.json();

  if (!response.ok) {
    return NextResponse.json(json, { status: response.status });
  }

  const parsed = (AuthMeResponseSchema as z.ZodType<AuthMeResponse>).parse(
    json,
  );

  return NextResponse.json(parsed);
}
