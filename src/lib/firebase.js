import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/setup#config-object
const firebaseConfig = {
    apiKey: "AIzaSyCk0rRyE4oUHt_jGAG2RrYMe9Q2zDr2vt0",
    authDomain: "project-1-29a60.firebaseapp.com",
    projectId: "project-1-29a60",
    storageBucket: "project-1-29a60.firebasestorage.app",
    messagingSenderId: "726084618376",
    appId: "1:726084618376:web:0c815c0894a2e5bd80f73d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
