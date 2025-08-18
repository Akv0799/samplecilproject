// src/lib/firebase.ts or src/firebase/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // Optional
import { getStorage } from "firebase/storage"; // Optional

const firebaseConfig = {
  apiKey: "AIzaSyCtM8qjPa6MSYwpLIU8s_0Xm9mdlW0Pg50",
  authDomain: "aciledu-6d783.firebaseapp.com",
  projectId: "aciledu-6d783",
  storageBucket: "aciledu-6d783.firebasestorage.app",
  messagingSenderId: "103213866331",
  appId: "1:103213866331:web:b7de3172da552490b04e7e",
  measurementId: "G-6ZLNL1XLV1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
