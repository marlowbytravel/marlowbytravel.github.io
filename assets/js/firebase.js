
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "marlowbytravel.firebaseapp.com",
  projectId: "marlowbytravel",
  storageBucket: "marlowbytravel.firebasestorage.app",
  messagingSenderId: "260788904315",
  appId: "1:260788904315:web:c7113d478acb5931245dde",
  measurementId: "G-V27JCRM7WT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// Login popup
const overlay = document.getElementById("overlay");
const openLogin = document.getElementById("open-login");
const closeLogin = document.getElementById("close-login");

if (overlay && openLogin && closeLogin) {
  openLogin.addEventListener("click", (e) => {
    e.preventDefault();
    overlay.classList.add("active");
  });

  closeLogin.addEventListener("click", () => {
    overlay.classList.remove("active");
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      overlay.classList.remove("active");
    }
  });
}

console.log("Marlowby Firebase initialized!");
