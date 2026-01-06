// src/firebase/config.ts
import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';

const firebaseConfigStr = process.env.NEXT_PUBLIC_FIREBASE_CONFIG;
let firebaseConfig: FirebaseOptions = {};

if (firebaseConfigStr) {
  try {
    firebaseConfig = JSON.parse(firebaseConfigStr);
  } catch (e) {
    console.error("Failed to parse NEXT_PUBLIC_FIREBASE_CONFIG", e);
  }
} else {
    console.warn("NEXT_PUBLIC_FIREBASE_CONFIG is not set. Firebase will not be initialized.");
}


// Initialize Firebase
// We only initialize the app if the config is not empty.
const app = !getApps().length && Object.keys(firebaseConfig).length > 0 ? initializeApp(firebaseConfig) : getApps().length > 0 ? getApp() : null;

export { app, firebaseConfig };
