import { initializeApp } from "firebase/app";
// import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyApyt-8u_FJ8t_yROP3wTHd8ZSUmYgLjgI",
  authDomain: "rise-fb82b.firebaseapp.com",
  projectId: "rise-fb82b",
  storageBucket: "rise-fb82b.appspot.com",
  messagingSenderId: "589465194478",
  appId: "1:589465194478:web:a1b0ee83ffa2d9df6048ff",
  measurementId: "G-33BQW4H946",
  databaseURL: "https://rise-fb82b-default-rtdb.firebaseio.com/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
export { db, auth };
