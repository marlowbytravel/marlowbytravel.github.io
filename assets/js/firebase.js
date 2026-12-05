<script type="module">
  // Firebase imports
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
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAVKxSwLwAAjO5XK6ePQuzdpw-2VG-J7f8",
  authDomain: "marlowbytravel.firebaseapp.com",
  projectId: "marlowbytravel",
  storageBucket: "marlowbytravel.firebasestorage.app",
  messagingSenderId: "260788904315",
  appId: "1:260788904315:web:c7113d478acb5931245dde",
  measurementId: "G-V27JCRM7WT"
};
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  // Initialize Authentication and Database
  const auth = getAuth(app);
  const db = getFirestore(app);
  const googleProvider = new GoogleAuthProvider();

  console.log("Marlowby Firebase initialized!");
</script>
