// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBZRtbosNHYlhCumeCiD7_9f99cEEkcF9o",
  authDomain: "e-cell-website-9e27e.firebaseapp.com",
  projectId: "e-cell-website-9e27e",
  storageBucket: "e-cell-website-9e27e.firebasestorage.app",
  messagingSenderId: "39081219275",
  appId: "1:39081219275:web:26a27f7b5113091f8df74e",
  measurementId: "G-52J5Q32H01"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)

export{db};