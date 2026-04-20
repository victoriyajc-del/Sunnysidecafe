// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCgamsCUR-7JDOjexCOleIf-fXXO9gTnkk",
  authDomain: "sunny-side-up-cf8b9.firebaseapp.com",
  projectId: "sunny-side-up-cf8b9",
  storageBucket: "sunny-side-up-cf8b9.firebasestorage.app",
  messagingSenderId: "997261765022",
  appId: "1:997261765022:web:d2a586edc3391c73840e8f",
  measurementId: "G-FEMXPVEL65"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);