import { NextRequest, NextResponse } from 'next/server';

import { AUTH_COOKIE_NAME } from '../../../../lib/auth.constants';
import { resolveCookieSecure } from '../../../../lib/auth-cookies';

export function POST(request: NextRequest) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(AUTH_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: resolveCookieSecure(request),
    path: '/',
    maxAge: 0,
  });

  return response;
}
