
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// ----------------------------------
// FIREBASE CONFIGURATION
// ----------------------------------

const firebaseConfig = {
  apiKey: "AIzaSyAVKxSwLwAAjO5XK6ePQuzdpw-2VG-J7f8",
  authDomain: "marlowbytravel.firebaseapp.com",
  projectId: "marlowbytravel",
  storageBucket: "marlowbytravel.firebasestorage.app",
  messagingSenderId: "260788904315",
  appId: "1:260788904315:web:c7113d478acb5931245dde",
  measurementId: "G-V27JCRM7WT"
};

// ----------------------------------
// INITIALIZE FIREBASE
// ----------------------------------

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

// ----------------------------------
// LOGIN POPUP ELEMENTS
// ----------------------------------

const overlay = document.getElementById("overlay");
const openLogin = document.getElementById("open-login");
const closeLogin = document.getElementById("close-login");

const googleButton = document.getElementById("googleSignIn");
const loginButton = document.getElementById("loginBtn");
const signupButton = document.getElementById("signupBtn");

const emailInput = document.getElementById("login-email");
const passwordInput = document.getElementById("login-password");
const feedback = document.getElementById("auth-feedback");

// ----------------------------------
// ACCOUNT HEADER ELEMENTS
// ----------------------------------

const accountMenu = document.getElementById("account-menu");
const accountName = document.getElementById("account-name");
const signOutButton = document.getElementById("sign-out-btn");

function showFeedback(message, isError = false) {
  if (!feedback) return;

  feedback.textContent = message;
  feedback.style.color = isError ? "#B3261E" : "#5E6B47";
}

// ----------------------------------
// OPEN AND CLOSE LOGIN POPUP
// ----------------------------------

function openPopup() {
  if (overlay) {
    overlay.classList.add("active");
  } else {
    console.error("Login popup not found: #overlay");
  }
}

function closePopup() {
  if (overlay) {
    overlay.classList.remove("active");
  }
}

if (openLogin) {
  openLogin.addEventListener("click", (e) => {
    e.preventDefault();
    openPopup();
  });
} else {
  console.error("Sign In link not found: #open-login");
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

// ----------------------------------
// GOOGLE SIGN IN
// ----------------------------------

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

// ----------------------------------
// EMAIL LOGIN
// ----------------------------------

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

// ----------------------------------
// CREATE ACCOUNT
// ----------------------------------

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

// ----------------------------------
// SAVE CUSTOM MARLOWBY BOX
// ----------------------------------

const saveBoxButton = document.getElementById("save-box-btn");
const saveFeedback = document.getElementById("save-feedback");

function showSaveFeedback(message, isError = false) {
  if (!saveFeedback) return;

  saveFeedback.textContent = message;
  saveFeedback.style.color = isError ? "#B3261E" : "#5E6B47";
}

function getBoxPreferences() {
  const selectedFlavor = document.querySelector(
    ".flavor-pill.active, .flavor-pill.selected, .flavor-pill[aria-pressed='true']"
  );

  const selectedDiets = document.querySelectorAll(
    ".diet-pill.active, .diet-pill.selected, .diet-pill[aria-pressed='true']"
  );

  const addon = document.getElementById("addon-select");
  const giftNote = document.getElementById("gift-note");
  const tier = document.getElementById("summary-tier");

  return {
    flavor: selectedFlavor?.textContent.trim() || "",
    addon: addon?.value || "",
    diets: Array.from(selectedDiets).map(item => item.textContent.trim()),
    giftNote: giftNote?.value.trim() || "",
    recommendedTier: tier?.textContent.trim() || "",
    updatedAt: serverTimestamp()
  };
}

if (saveBoxButton) {
  saveBoxButton.addEventListener("click", async () => {
    const user = auth.currentUser;

    if (!user) {
      showSaveFeedback("Please sign in before saving your box.");
      openPopup();
      return;
    }

    try {
      showSaveFeedback("Saving your box...");

      const preferencesRef = doc(
        db,
        "users",
        user.uid,
        "preferences",
        "current"
      );

      await setDoc(preferencesRef, getBoxPreferences());

      showSaveFeedback("Your Marlowby box has been saved!");

    } catch (error) {
      console.error("Error saving box:", error);
      showSaveFeedback("Couldn't save your box. Please try again.", true);
    }
  });
}

// ----------------------------------
// LOAD SAVED CUSTOM BOX
// ----------------------------------

async function loadSavedBox(user) {
  try {
    const preferencesRef = doc(
      db,
      "users",
      user.uid,
      "preferences",
      "current"
    );

    const snapshot = await getDoc(preferencesRef);

    if (!snapshot.exists()) {
      console.log("No saved box found.");
      return;
    }

    const preferences = snapshot.data();

    console.log("Saved Marlowby box:", preferences);

    const addon = document.getElementById("addon-select");

    if (addon && preferences.addon) {
      addon.value = preferences.addon;
      addon.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const giftNote = document.getElementById("gift-note");

    if (giftNote) {
      giftNote.value = preferences.giftNote || "";
      giftNote.dispatchEvent(new Event("input", { bubbles: true }));
    }

    showSaveFeedback("Your saved box was found!");

  } catch (error) {
    console.error("Error loading saved box:", error);
  }
}

// ----------------------------------
// UPDATE HEADER WHEN USER SIGNS IN
// ----------------------------------

onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Logged in:", user.email);

    const firstName = user.displayName
      ? user.displayName.trim().split(" ")[0]
      : user.email?.split("@")[0] || "Account";

    // Show user's name
    if (accountName) {
      accountName.textContent = `Hi, ${firstName}`;
    }

    // Hide Sign In
    if (openLogin) {
      openLogin.hidden = true;
    }

    // Show account menu
    if (accountMenu) {
      accountMenu.hidden = false;
    }

    loadSavedBox(user);

  } else {
    console.log("No user is currently signed in.");

    // Restore Sign In
    if (openLogin) {
      openLogin.hidden = false;
    }

    // Hide account menu
    if (accountMenu) {
      accountMenu.hidden = true;
    }

    if (accountName) {
      accountName.textContent = "";
    }
  }
});

// ----------------------------------
// SIGN OUT
// ----------------------------------

if (signOutButton) {
  signOutButton.addEventListener("click", async () => {
    try {
      await signOut(auth);
      console.log("Successfully signed out!");

    } catch (error) {
      console.error("Sign-out error:", error);
    }
  });
}

// ----------------------------------
// FINISHED
// ----------------------------------

console.log("Marlowby Firebase initialized!");
