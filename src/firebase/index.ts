// src/firebase/index.ts
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { app } from '@/firebase/config';
import type { FirebaseApp } from 'firebase/app';

export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';

type FirebaseServices = {
  app: FirebaseApp | null;
  auth: Auth | null;
  firestore: Firestore | null;
};

// We want to initialize Firebase services once and make them available to the
// whole app.
let services: FirebaseServices | undefined;

// This function is used to initialize Firebase services.
// It should only be called once on the server.
export function initializeFirebase(): FirebaseServices {
  if (services) {
    return services;
  }

  if (app) {
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    services = { app, auth, firestore };
  } else {
    services = { app: null, auth: null, firestore: null };
  }

  return services;
}
