'use client';

import { createContext, useContext, useMemo, useState } from 'react';
import type { AuthUser } from '@packages/schemas';

export type AppUser =
  | { status: 'anonymous' }
  | { status: 'authenticated'; user: AuthUser };

export type AppContextValue = {
  currentUser: AppUser;
  isAuthenticated: boolean;
  setCurrentUser: (user: AppUser) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

type AppProviderProps = {
  initialUser?: AppUser;
  children: React.ReactNode;
};

export function AppProvider({ initialUser, children }: AppProviderProps) {
  const [currentUser, setCurrentUser] = useState<AppUser>(
    initialUser ?? { status: 'anonymous' },
  );

  const value = useMemo<AppContextValue>(() => {
    return {
      currentUser,
      isAuthenticated: currentUser.status === 'authenticated',
      setCurrentUser,
    };
  }, [currentUser]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('AppContext is not available.');
  }

  return context;
}
