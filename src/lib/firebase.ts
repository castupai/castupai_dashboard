// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyABy-wYmVj3FKVgkomN2cIOuU2InpEX-ek",
    authDomain: "castupai.firebaseapp.com",
    projectId: "castupai",
    storageBucket: "castupai.firebasestorage.app",
    messagingSenderId: "908396948396",
    appId: "1:908396948396:web:196aff3cd8cd5cd47ae809",
    measurementId: "G-56M6CCLK9E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };
