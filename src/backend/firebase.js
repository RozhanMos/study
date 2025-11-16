import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAzvaD7QlprYpWPRtUM8se1XukFG8wqT84",
  authDomain: "instastudy-e0a2c.firebaseapp.com",
  projectId: "instastudy-e0a2c",
  storageBucket: "instastudy-e0a2c.appspot.com",
  messagingSenderId: "174847430778",
  appId: "1:174847430778:web:8608b159c165b44624abc3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exports
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Fixed getUserProfile function
export async function getUserProfile(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { uid, ...docSnap.data() }; // ✅ Include UID here
  } else {
    return null;
  }
}