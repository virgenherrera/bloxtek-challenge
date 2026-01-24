import { NextRequest } from 'next/server';

export const resolveCookieSecure = (request: NextRequest) => {
  if (request.nextUrl.protocol === 'https:') {
    return true;
  }

  return request.headers.get('x-forwarded-proto') === 'https';
};
