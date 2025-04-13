// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAkHX9EpNjYGZ9ZEar4jr2dDYgswafneQM",
  authDomain: "e-cell-test.firebaseapp.com",
  projectId: "e-cell-test",
  storageBucket: "e-cell-test.firebasestorage.app",
  messagingSenderId: "314515082889",
  appId: "1:314515082889:web:7e3d7cd0e778307ab80058",
  measurementId: "G-PVKWED5C4F",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
