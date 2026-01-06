// src/firebase/provider.tsx
'use client';

import {
  createContext,
  useContext,
  useMemo,
  type PropsWithChildren,
} from 'react';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import { initializeFirebase, type FirebaseServices } from '@/firebase';

type FirebaseContextValue = FirebaseServices;

const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

export function FirebaseProvider({
  children,
}: PropsWithChildren) {
  const firebaseServices = useMemo(() => {
    // We only want to initialize Firebase on the client.
    // We can use the presence of the `window` object to detect this.
    if (typeof window !== 'undefined') {
      return initializeFirebase();
    }
    return { app: null, auth: null, firestore: null };
  }, []);

  return (
    <FirebaseContext.Provider value={firebaseServices}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
}

export function useFirebaseApp() {
  const context = useContext(FirebaseContext);

  if (!context) {
    throw new Error('useFirebaseApp must be used within a FirebaseProvider');
  }

  return context.app;
}

export function useFirestore() {
  const context = useContext(FirebaseContext);

  if (!context) {
    throw new Error('useFirestore must be used within a FirebaseProvider');
  }

  return context.firestore;
}

export function useAuth() {
  const context = useContext(FirebaseContext);

  if (!context) {
    throw new Error('useAuth must be used within a FirebaseProvider');
  }

  return context.auth;
}
