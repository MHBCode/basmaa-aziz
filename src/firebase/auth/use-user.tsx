// src/firebase/auth/use-user.tsx
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';

import { useAuth } from '@/firebase/provider';
import { signInAnonymously } from 'firebase/auth';

type AuthState = {
  user: User | null;
  loading: boolean;
};

export function useUser() {
  const auth = useAuth();
  const [state, setState] = useState<AuthState>({
    user: null,
    loading: true,
  });

  useEffect(() => {
    if (!auth) {
      return;
    }
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        if (user) {
          setState({ user, loading: false });
        } else {
          // If the user is not logged in, we sign them in anonymously.
          // This is useful for providing a consistent experience for all users.
          signInAnonymously(auth).catch((error) => {
            console.error('Anonymous sign-in failed:', error);
            setState({ user: null, loading: false });
          });
        }
      },
      (error) => {
        console.error('Auth state change error:', error);
        setState({ user: null, loading: false });
      }
    );

    return () => unsubscribe();
  }, [auth]);

  return state;
}
