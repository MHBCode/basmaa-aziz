// src/firebase/config.ts
import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';

const firebaseConfig: FirebaseOptions = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
};

// Initialize Firebase
// We only initialize the app if the config has a projectId.
const app = !getApps().length && firebaseConfig.projectId ? initializeApp(firebaseConfig) : getApps().length > 0 ? getApp() : null;

if (!app) {
    console.warn("Firebase config is missing or incomplete. Firebase will not be initialized.");
}


export { app, firebaseConfig };
