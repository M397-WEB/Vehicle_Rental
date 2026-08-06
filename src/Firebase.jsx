// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional


export const styleObj={
  display:"block",
  margin:"40vh auto"
}
const firebaseConfig = {
  apiKey: "AIzaSyBwDG50eI0D7oA0CQVt65coFndYfU_vWio",
  authDomain: "vehiclerental-ed1d9.firebaseapp.com",
  projectId: "vehiclerental-ed1d9",
  storageBucket: "vehiclerental-ed1d9.firebasestorage.app",
  messagingSenderId: "804992832692",
  appId: "1:804992832692:web:06186d0fcee133cc8033e1",
  measurementId: "G-SDZ3CPP4MH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();