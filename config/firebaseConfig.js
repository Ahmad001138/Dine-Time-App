// Import the functions you need from the SDKs
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔥 Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDsUtUTwd6eM02QftgrDUdx72QBIHaYQrk",
  authDomain: "dinetime-firebase-18610.firebaseapp.com",
  projectId: "dinetime-firebase-18610",
  storageBucket: "dinetime-firebase-18610.firebasestorage.app",
  messagingSenderId: "21002818459",
  appId: "1:21002818459:web:2c65327555703da780073e"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
