import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace with YOUR config from Firebase console
const firebaseConfig = {
  apiKey: "AIzaSyCXL8uxq5QVp36fKxFjaneXCGtqwYkvmH0",
  authDomain: "playforge-fd54e.firebaseapp.com",
  projectId: "playforge-fd54e",
  storageBucket: "playforge-fd54e.firebasestorage.app",
  messagingSenderId: "590016467796",
  appId: "1:590016467796:web:52eba8cfb02122e2ad6ec1",
  measurementId: "G-RZWS2XDWTM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);