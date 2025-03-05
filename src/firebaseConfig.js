import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

export const firebaseConfig = {
    apiKey: "AIzaSyA6NZPtqw8t4FyQvXqwxiVQBHLTR7nvgys",
    authDomain: "geminigreens-51033.firebaseapp.com",
    projectId: "geminigreens-51033",
    storageBucket: "geminigreens-51033.firebasestorage.app",
    messagingSenderId: "944162892662",
    appId: "1:944162892662:web:fd28691b4f3a02077aa857",
    measurementId: "G-0RSRYLYTJ3",
};

const app = initializeApp(firebaseConfig);

let analytics;
if (typeof window !== "undefined") {
    isSupported()
        .then((supported) => {
            if (supported) {
                analytics = getAnalytics(app);
            }
        })
        .catch(console.error);
}

// Initialize Firestore
const db = getFirestore(app);

// Initialize Firebase Authentication
const auth = getAuth(app); // Initialize Authenticatio

export { db, auth };