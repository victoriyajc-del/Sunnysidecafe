// ─────────────────────────────────────────────
// STEP 1: Import Firebase tools from the CDN
// ─────────────────────────────────────────────
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";


// ─────────────────────────────────────────────
// STEP 2: Paste your Firebase config here
// (from Firebase Console → Project Settings → Your apps)
// ─────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyCgamsCUR-7JDOjexCOleIf-fXXO9gTnkk",
  authDomain:        "sunny-side-up-cf8b9.firebaseapp.com",
  projectId:         "sunny-side-up-cf8b9",
  storageBucket:     "sunny-side-up-cf8b9.firebasestorage.app",
  messagingSenderId: "997261765022",
  appId:             "1:997261765022:web:d2a586edc3391c73840e8f",
  measurementId:     "G-FEMXPVEL65"
};


// ─────────────────────────────────────────────
// STEP 3: Initialize Firebase
// ─────────────────────────────────────────────
const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);


// ─────────────────────────────────────────────
// SIGN UP
// Creates a new user with email and password.
// ─────────────────────────────────────────────
export async function signUp(email, password) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}


// ─────────────────────────────────────────────
// LOG IN
// Signs in an existing user with email and password.
// ─────────────────────────────────────────────
export async function logIn(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}


// ─────────────────────────────────────────────
// LOG OUT
// Signs the current user out.
// ─────────────────────────────────────────────
export async function logOut() {
  await signOut(auth);
}


// ─────────────────────────────────────────────
// PROTECT A PAGE
// Call this on any page that requires login.
// If no user is signed in, redirects to login.html.
// ─────────────────────────────────────────────
export function requireLogin(redirectTo = "login.html") {
  onAuthStateChanged(auth, function (user) {
    if (!user) {
      window.location.href = redirectTo;
    }
  });
}


// ─────────────────────────────────────────────
// GET CURRENT USER
// Returns the currently signed-in user, or null.
// ─────────────────────────────────────────────
export function getCurrentUser() {
  return auth.currentUser;
}


// ─────────────────────────────────────────────
// WATCH AUTH STATE
// Runs a callback whenever login state changes.
// Useful for updating the navbar (show/hide Login button).
// ─────────────────────────────────────────────
export function watchAuthState(callback) {
  onAuthStateChanged(auth, callback);
}
