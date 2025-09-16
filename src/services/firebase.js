// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Config gerado pelo Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDdYcS_e9OT00ff7Oa1pGPSraMMOTZeccM",
  authDomain: "listatarefasplus-cee28.firebaseapp.com",
  projectId: "listatarefasplus-cee28",
  storageBucket: "listatarefasplus-cee28.firebasestorage.app",
  messagingSenderId: "920474423714",
  appId: "1:920474423714:web:8e34271652e15b81bce2fb"
};

// Inicializa o app
const app = initializeApp(firebaseConfig);

// Exporta serviços que vamos usar no app
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
