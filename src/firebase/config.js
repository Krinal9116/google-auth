import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBmc1kO4Cf9vt9qlRZ55RMcO5foaUCODf4",
  authDomain: "auth-9daa0.firebaseapp.com",
  projectId: "auth-9daa0",
  storageBucket: "auth-9daa0.firebasestorage.app",
  messagingSenderId: "935110041764",
  appId: "1:935110041764:web:ab7fa41ee9b588f8f80631",
  measurementId: "G-961G328BHG"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
