
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// IMPORTANT: Replace this with your actual Firebase config object
const firebaseConfig = {
  "projectId": "studio-387232007-db11e",
  "appId": "1:1017707727220:web:65298f3e996663f0e58421",
  "apiKey": "AIzaSyAhsFYNxiplioeGtHn_ZRZit4PiwZMpEdk",
  "authDomain": "studio-387232007-db11e.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "1017707727220"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const firestore = getFirestore(app);
const auth = getAuth(app);

export { app, firestore, auth };
