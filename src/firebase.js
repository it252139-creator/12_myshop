// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCjnaYWIUto3eHPSnD2PyKU_NI34KahD5k",
  authDomain: "react-ecsite-81d83.firebaseapp.com",
  projectId: "react-ecsite-81d83",
  storageBucket: "react-ecsite-81d83.firebasestorage.app",
  messagingSenderId: "614734815133",
  appId: "1:614734815133:web:eb0fd50720c819c84a5974"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
