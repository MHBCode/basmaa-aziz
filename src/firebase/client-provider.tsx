// src/firebase/client-provider.tsx
'use client';

import { useEffect } from 'react';
import { initializeFirebase, useFirebase } from '@/firebase';

// This provider is responsible for initializing Firebase on the client side.
// We need to make sure that we're only initializing Firebase once.
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { setFirebase } = useFirebase();

  useEffect(() => {
    // We only want to initialize Firebase on the client.
    // We can use the presence of the `window` object to detect this.
    if (typeof window !== 'undefined') {
      const services = initializeFirebase();
      if(services.app) {
        setFirebase(services);
      }
    }
  }, [setFirebase]);

  return <>{children}</>;
}
