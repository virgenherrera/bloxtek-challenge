'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { useAppContext } from '../contexts/app-context';
import { AuthService } from '../services/auth.service';

export function LogoutButton() {
  const router = useRouter();
  const { setCurrentUser } = useAppContext();
  const [pending, setPending] = useState(false);

  const onLogout = () => {
    setPending(true);
    void (async () => {
      try {
        const authService = new AuthService();
        await authService.logout();
        setCurrentUser({ status: 'anonymous' });
      } finally {
        setPending(false);
        router.push('/login');
      }
    })();
  };

  return (
    <button type="button" onClick={onLogout} disabled={pending}>
      {pending ? 'Signing out...' : 'Sign out'}
    </button>
  );
}
