// src/firebase/client-provider.tsx
'use client';

import { useEffect, useState } from 'react';
import { initializeFirebase, FirebaseProvider, useFirebase } from '@/firebase';
import type { FirebaseApp } from 'firebase/app';
import type { Auth } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore';

// This provider is responsible for initializing Firebase on the client side.
// We need to make sure that we're only initializing Firebase once.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const serverFirebase = useFirebase();
  const [clientFirebase, setClientFirebase] = useState<
    | {
        app: FirebaseApp | null;
        auth: Auth | null;
        firestore: Firestore | null;
      }
    | undefined
  >(undefined);

  useEffect(() => {
    // We only want to initialize Firebase on the client.
    // We can use the presence of the `window` object to detect this.
    // We also want to make sure we're not re-initializing Firebase.
    if (typeof window !== 'undefined' && !clientFirebase) {
      setClientFirebase(initializeFirebase());
    }
  }, [clientFirebase]);

  // If we have a client-side Firebase instance, we use it.
  // Otherwise, we use the server-side instance.
  const firebase = clientFirebase ?? serverFirebase;
  if (!firebase) {
    return null;
  }

  const { app, auth, firestore } = firebase;

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
}
