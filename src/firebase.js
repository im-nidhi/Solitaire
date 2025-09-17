// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwMO4thU4nziBjrR3AXVwFqPTB6i3H6uo",
  authDomain: "solitaire-infosys.firebaseapp.com",
  projectId: "solitaire-infosys",
  storageBucket: "solitaire-infosys.firebasestorage.app",
  messagingSenderId: "158971755542",
  appId: "1:158971755542:web:94150cb687c6b57ac6c937",
  measurementId: "G-5T7YPV1SXX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Correctly create auth and firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
