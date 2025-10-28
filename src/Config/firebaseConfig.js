// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  onAuthStateChanged, 
  signOut 
} from "firebase/auth";

// 🔥 Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDyoLDoJqc_iUPa6jWNO-0ZnvQN8-mw2Ls",
  authDomain: "nexera-9d999.firebaseapp.com",
  projectId: "nexera-9d999",
  storageBucket: "nexera-9d999.firebasestorage.app",
  messagingSenderId: "1096706229801",
  appId: "1:1096706229801:web:62602e403d618c5c17be38",
  measurementId: "G-JYH524X4WZ"
};

// 🔧 Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app); // ✅ Properly create auth instance

// ✅ Export everything correctly
export { auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut };
