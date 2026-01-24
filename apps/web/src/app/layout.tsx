import type { ReactNode } from 'react';

import './globals.css';

export const metadata = {
  title: 'Nest + Next Monorepo',
  description: 'Fullstack health check powered by Nest and Next',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
