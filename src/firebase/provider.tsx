// src/firebase/provider.tsx
'use client';

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type PropsWithChildren,
  type Dispatch,
  type SetStateAction,
} from 'react';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';
import type { FirebaseServices } from '@/firebase';


type FirebaseContextValue = {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
  setFirebase: Dispatch<SetStateAction<FirebaseServices>>;
};

const FirebaseContext = createContext<FirebaseContextValue | undefined>(
  undefined
);

export function FirebaseProvider({
  children,
}: PropsWithChildren) {
  const [firebase, setFirebase] = useState<FirebaseServices>({ app: null, auth: null, firestore: null });
  
  const memoizedValue = useMemo(() => ({
    ...firebase,
    setFirebase,
  }), [firebase]);

  return (
    <FirebaseContext.Provider value={memoizedValue}>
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
