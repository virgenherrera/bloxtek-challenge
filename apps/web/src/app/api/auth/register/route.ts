import { NextRequest, NextResponse } from 'next/server';

import {
  AuthRegisterRequestSchema,
  AuthResponseSchema,
  type AuthRegisterRequest,
  type AuthResponse,
} from '@packages/schemas';
import { z } from 'zod';
import { AUTH_COOKIE_NAME } from '../../../../lib/auth.constants';
import { resolveCookieSecure } from '../../../../lib/auth-cookies';
import { getServerConfig } from '../../../../lib/app-config';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const payload = (
    AuthRegisterRequestSchema as z.ZodType<AuthRegisterRequest>
  ).parse(body);
  const { apiBaseUrl } = getServerConfig();

  const response = await fetch(new URL('/api/auth/register', apiBaseUrl).href, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const json = await response.json();

  if (!response.ok) {
    return NextResponse.json(json, { status: response.status });
  }

  const parsed = (AuthResponseSchema as z.ZodType<AuthResponse>).parse(json);
  const nextResponse = NextResponse.json(parsed);
  nextResponse.cookies.set(AUTH_COOKIE_NAME, parsed.accessToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: resolveCookieSecure(request),
    path: '/',
  });

  return nextResponse;
}
