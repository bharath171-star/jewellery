// Firebase v9 Modular SDK
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBfA3JZdzJEtWFFo6fNBKVnh6C7naz8zJU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "jewelry-website-51e99.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "jewelry-website-51e99",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "jewelry-website-51e99.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "600704099953",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:600704099953:web:b18428bfd613516b321dd0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
