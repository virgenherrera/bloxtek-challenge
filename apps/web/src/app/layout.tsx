import type { ReactNode } from 'react';

import { AppProvider, type AppUser } from '../contexts/app-context';
import { getServerAuthUser } from '../services/auth.server';

import './globals.css';

export const metadata = {
  title: 'Nest + Next Monorepo',
  description: 'Fullstack health check powered by Nest and Next',
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getServerAuthUser();
  const initialUser: AppUser = user
    ? { status: 'authenticated', user }
    : { status: 'anonymous' };

  return (
    <html lang="en">
      <body>
        <AppProvider initialUser={initialUser}>
          <main>{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
