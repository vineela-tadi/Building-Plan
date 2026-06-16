import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCOAY-L6mReaE7113VYHELOzkPs8WLFepw",
  authDomain: "apna-ghar-c1eee.firebaseapp.com",
  projectId: "apna-ghar-c1eee",
  storageBucket: "apna-ghar-c1eee.firebasestorage.app",
  messagingSenderId: "280662256868",
  appId: "1:280662256868:web:daac1662eaadf1d842d0f1",
  measurementId: "G-F4215ZG5TL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
