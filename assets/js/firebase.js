
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVKxSwLwAAjO5XK6ePQuzdpw-2VG-J7f8",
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
const googleProvider = new GoogleAuthProvider();

// Login popup elements
const overlay = document.getElementById("overlay");
const openLogin = document.getElementById("open-login");
const closeLogin = document.getElementById("close-login");

const googleButton = document.getElementById("googleSignIn");
const loginButton = document.getElementById("loginBtn");
const signupButton = document.getElementById("signupBtn");

const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const feedback = document.getElementById("auth-feedback");

// Display feedback
function showFeedback(message, isError = false) {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.style.color = isError ? "#B3261E" : "#5E6B47";
}

// Open popup
if (openLogin && overlay) {
  openLogin.addEventListener("click", (e) => {
    e.preventDefault();
    overlay.classList.add("active");
  });
}

// Close popup
function closePopup() {
  if (overlay) overlay.classList.remove("active");
}

if (closeLogin) {
  closeLogin.addEventListener("click", closePopup);
}

if (overlay) {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePopup();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePopup();
});

// Google Sign In
if (googleButton) {
  googleButton.addEventListener("click", async () => {
    try {
      showFeedback("Connecting to Google...");
      await signInWithPopup(auth, googleProvider);
      showFeedback("Successfully signed in!");
      closePopup();
    } catch (error) {
      showFeedback(error.message, true);
      console.error("Google sign-in error:", error);
    }
  });
}

// Email and password login
if (loginButton) {
  loginButton.addEventListener("click", async () => {
    const email = emailInput?.value.trim();
    const password = passwordInput?.value;

    if (!email || !password) {
      showFeedback("Please enter your email and password.", true);
      return;
    }

    try {
      showFeedback("Logging in...");
      await signInWithEmailAndPassword(auth, email, password);
      showFeedback("Successfully logged in!");
      closePopup();
    } catch (error) {
      showFeedback(error.message, true);
      console.error("Login error:", error);
    }
  });
}

// Create Account
if (signupButton) {
  signupButton.addEventListener("click", async () => {
    const email = emailInput?.value.trim();
    const password = passwordInput?.value;

    if (!email || !password) {
      showFeedback("Please enter an email and password.", true);
      return;
    }

    try {
      showFeedback("Creating your account...");
      await createUserWithEmailAndPassword(auth, email, password);
      showFeedback("Your account was created successfully!");
      closePopup();
    } catch (error) {
      showFeedback(error.message, true);
      console.error("Account creation error:", error);
    }
  });
}

// Monitor login status
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in:", user.email);
  } else {
    console.log("No user is currently signed in.");
  }
});

console.log("Marlowby Firebase initialized!");
